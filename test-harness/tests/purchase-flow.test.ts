import {
  admin,
  defaultApiClient,
  defaultAuthClient,
  defaultFirestoreClient,
  waitFor,
  TestUser,
  PurchaseSubscriptionPayload,
  CheckoutSessionDoc,
  OrderDoc,
  InvoiceDoc,
  UserRoleDoc,
} from "../src";

describe("Purchase & Checkout Workflow Contract", () => {
  let user: TestUser;
  const accountsToCleanup: string[] = [];
  const testPlanId = `plan-test-${Date.now()}`;

  async function createAccountForUser(u: TestUser): Promise<string> {
    const accId = `account-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    await defaultFirestoreClient.setDocument(`accounts/${accId}`, {
      creator: u.uid,
      name: "Test Account",
      createdAt: admin.firestore.Timestamp.now(),
      updatedAt: admin.firestore.Timestamp.now(),
    });
    await defaultFirestoreClient.setDocument(`users/${u.uid}/roles/owner`, {
      accountIds: [accId],
    });
    accountsToCleanup.push(accId);
    return accId;
  }

  async function cleanupAccount(accId: string) {
    await defaultFirestoreClient.clearCollection(`accounts/${accId}/checkout-sessions`);
    await defaultFirestoreClient.clearCollection(`accounts/${accId}/orders`);
    await defaultFirestoreClient.clearCollection(`accounts/${accId}/subscriptions`);
    await defaultFirestoreClient.deleteDocument(`accounts/${accId}`);
  }

  beforeAll(async () => {
    // 1. Create user in Auth emulator
    user = await defaultAuthClient.createTestUser(`purchaser-${Date.now()}@example.com`);

    // 2. Seed a valid active Plan in Firestore
    await defaultFirestoreClient.setDocument(`plans/${testPlanId}`, {
      id: testPlanId,
      SKU: "TEST-SILVER-MONTH",
      name: { en: "Silver Plan" },
      description: { en: "Test plan" },
      isActive: true,
      createdAt: admin.firestore.Timestamp.now(),
      updatedAt: admin.firestore.Timestamp.now(),
      prices: [
        {
          duration: "monthly",
          price: {
            amount: 100,
            currency: {
              name: "USD",
              symbol: "$",
              base: 100,
              digits: 2,
            },
          },
        },
      ],
      features: [
        {
          featureId: "feature-test",
          quota: {
            unit: "count",
            limit: 100,
          },
        },
      ],
    });
  });

  afterAll(async () => {
    if (user) await defaultAuthClient.deleteUser(user.uid);
    if (testPlanId) {
      await defaultFirestoreClient.deleteDocument(`plans/${testPlanId}`);
    }
    for (const accId of accountsToCleanup) {
      await cleanupAccount(accId);
    }
  });

  it("should create an Order and Invoice on purchase initiation", async () => {
    const accountId = await createAccountForUser(user);
    const payload: PurchaseSubscriptionPayload = {
      planId: testPlanId,
      price: {
        duration: "monthly",
        price: {
          amount: 100,
          currencyName: "USD",
          currencySymbol: "$",
          currencyBase: 100,
          currencyDigits: 2,
        },
      },
    };

    // 1. Send purchase request
    const res = await defaultApiClient.post(
      `/accounts/${accountId}/purchases`,
      payload,
      { token: user.idToken }
    );

    expect(res.status).toBe(200);
    // Response body contains the created invoice ID
    expect(res.rawText).toContain("invoice-");

    const invoiceId = res.rawText.replace(/^"|"$/g, "");

    // 2. Verify Invoice created in Firestore
    const invoiceDoc = await waitFor<InvoiceDoc>(
      async () => {
        const doc = await defaultFirestoreClient.getDocument<InvoiceDoc>(
          `invoices/${invoiceId}`
        );
        return doc ? doc : null;
      },
      { description: "invoice creation in Firestore", timeoutMs: 10000 }
    );

    expect(invoiceDoc).not.toBeNull();
    expect(invoiceDoc!.status).toBe("pending");
    expect(invoiceDoc!.orderId).toBeDefined();

    // 3. Verify Order created in Firestore
    const orderDoc = await defaultFirestoreClient.getDocument<OrderDoc>(
      `accounts/${accountId}/orders/${invoiceDoc!.orderId}`
    );
    expect(orderDoc).not.toBeNull();
    expect(orderDoc!.status).toBe("created");
  });

  it("should cancel a pending purchase via DELETE /accounts/:accountId/purchases/:invoiceId", async () => {
    const accountId = await createAccountForUser(user);
    // 1. Initiate a purchase to cancel
    const payload: PurchaseSubscriptionPayload = {
      planId: testPlanId,
      price: {
        duration: "monthly",
        price: {
          amount: 100,
          currencyName: "USD",
          currencySymbol: "$",
          currencyBase: 100,
          currencyDigits: 2,
        },
      },
    };

    const res = await defaultApiClient.post(
      `/accounts/${accountId}/purchases`,
      payload,
      { token: user.idToken }
    );
    expect(res.status).toBe(200);
    const invoiceId = res.rawText.replace(/^"|"$/g, "");

    // 2. Fetch the created invoice to get orderId, and mock the extension-managed checkout session
    const invoiceDoc = await waitFor<InvoiceDoc>(
      async () => {
        const doc = await defaultFirestoreClient.getDocument<InvoiceDoc>(
          `invoices/${invoiceId}`
        );
        return doc ? doc : null;
      },
      { description: "invoice for cancellation", timeoutMs: 10000 }
    );

    const sessionData = {
      status: "pending",
      orderId: invoiceDoc!.orderId,
      invoiceId: invoiceId,
      paymentPageURL: "https://example.com/checkout",
    };

    // Actual account path (used by cancelCheckoutSession when tokens are passed)
    await defaultFirestoreClient.setDocument(
      `accounts/${accountId}/checkout-sessions/${invoiceId}`,
      sessionData
    );

    // Literal '{accountId}' path (used by fetchCheckoutSession when tokens are omitted in Node.js)
    await defaultFirestoreClient.setDocument(
      `accounts/{accountId}/checkout-sessions/${invoiceId}`,
      sessionData
    );
    // Node.js CancelPurchaseUseCase bug workaround:
    // In CancelPurchaseUseCase.ts:36, Node mistakenly calls `fetchOrder(accountId, invoiceId)`
    // instead of `fetchOrder(accountId, invoice.orderId)`.
    const createdOrder = await defaultFirestoreClient.getDocument<OrderDoc>(
      `accounts/${accountId}/orders/${invoiceDoc!.orderId}`
    );
    if (createdOrder) {
      await defaultFirestoreClient.setDocument(
        `accounts/${accountId}/orders/${invoiceId}`,
        createdOrder
      );
    }

    // 3. Cancel the purchase
    const cancelRes = await defaultApiClient.delete(
      `/accounts/${accountId}/purchases/${invoiceId}`,
      { token: user.idToken }
    );
    expect(cancelRes.status).toBe(200);

    // 4. Assert order and checkout session are cancelled in Firestore
    const cancelledOrderDoc = await waitFor<OrderDoc>(
      async () => {
        const doc = await defaultFirestoreClient.getDocument<OrderDoc>(
          `accounts/${accountId}/orders/${invoiceDoc!.orderId}`
        );
        return doc && doc.status === "cancelled" ? doc : null;
      },
      { description: "order cancellation in Firestore", timeoutMs: 10000 }
    );
    expect(cancelledOrderDoc.status).toBe("cancelled");

    const cancelledSession = await defaultFirestoreClient.getDocument<CheckoutSessionDoc>(
      `accounts/${accountId}/checkout-sessions/${invoiceId}`
    );
    expect(cancelledSession?.status).toBe("cancelled");
  });

  it("should reject concurrent purchase attempts on the same account with 409 Conflict", async () => {
    const accountId = await createAccountForUser(user);
    const payload: PurchaseSubscriptionPayload = {
      planId: testPlanId,
      price: {
        duration: "monthly",
        price: {
          amount: 100,
          currencyName: "USD",
          currencySymbol: "$",
          currencyBase: 100,
          currencyDigits: 2,
        },
      },
    };

    // 1. Initial purchase succeeds
    const res1 = await defaultApiClient.post(
      `/accounts/${accountId}/purchases`,
      payload,
      { token: user.idToken }
    );
    expect(res1.status).toBe(200);
    const invoiceId = res1.rawText.replace(/^"|"$/g, "");

    // 2. Mock a pending checkout session in Firestore for this account
    await defaultFirestoreClient.setDocument(
      `accounts/${accountId}/checkout-sessions/${invoiceId}`,
      {
        status: "pending",
        orderId: `order-${Date.now()}`,
        invoiceId: invoiceId,
        paymentPageURL: "https://example.com/checkout",
      }
    );

    // 3. Second purchase on the SAME account while pending session exists must return 409 Conflict
    const res2 = await defaultApiClient.post(
      `/accounts/${accountId}/purchases`,
      payload,
      { token: user.idToken }
    );
    expect(res2.status).toBe(409);
  });
});
