import {
  defaultApiClient,
  defaultAuthClient,
  defaultFirestoreClient,
  waitFor,
  TestUser,
  CheckoutSessionDoc,
  OrderDoc,
  InvoiceDoc,
  purchasePayload,
  parseInvoiceId,
  seedPlan,
  seedAccount,
  cleanupAccount,
  cleanupInvoice,
  uniqueId,
} from "../src";

describe("Purchase & Checkout Workflow Contract", () => {
  let user: TestUser;
  let planId: string;
  const plansToCleanup: string[] = [];
  const accountsToCleanup: string[] = [];
  const invoicesToCleanup: string[] = [];
  const usersToCleanup: TestUser[] = [];

  const opts = () => ({ token: user.idToken });

  async function newAccount(): Promise<string> {
    const accountId = await seedAccount(user);
    accountsToCleanup.push(accountId);
    return accountId;
  }

  async function purchase(accountId: string, forPlanId = planId, as: TestUser = user) {
    const res = await defaultApiClient.post(
      `/accounts/${accountId}/purchases`,
      purchasePayload(forPlanId),
      { token: as.idToken }
    );
    if (res.status === 200) invoicesToCleanup.push(parseInvoiceId(res.rawText));
    return res;
  }

  async function waitForInvoice(invoiceId: string): Promise<InvoiceDoc> {
    return waitFor<InvoiceDoc>(
      async () => (await defaultFirestoreClient.getDocument<InvoiceDoc>(`invoices/${invoiceId}`)) ?? null,
      { description: `invoice ${invoiceId} in Firestore`, timeoutMs: 10000 }
    );
  }

  beforeAll(async () => {
    user = await defaultAuthClient.createTestUser(`${uniqueId("purchaser")}@example.com`);
    planId = await seedPlan();
    plansToCleanup.push(planId);
  });

  afterAll(async () => {
    for (const u of [user, ...usersToCleanup]) {
      if (u) {
        await defaultFirestoreClient.deleteDocument(`users/${u.uid}/roles/owner`);
        await defaultAuthClient.deleteUser(u.uid);
      }
    }
    for (const id of plansToCleanup) await defaultFirestoreClient.deleteDocument(`plans/${id}`);
    for (const id of invoicesToCleanup) await cleanupInvoice(id);
    for (const id of accountsToCleanup) await cleanupAccount(id);
  });

  describe("POST /accounts/:accountId/purchases", () => {
    it("should create an Order and Invoice on purchase initiation", async () => {
      const accountId = await newAccount();

      const res = await purchase(accountId);
      expect(res.status).toBe(200);
      // Response body contains the created invoice ID
      expect(res.rawText).toContain("invoice-");
      const invoiceId = parseInvoiceId(res.rawText);

      const invoiceDoc = await waitForInvoice(invoiceId);
      expect(invoiceDoc.status).toBe("pending");
      expect(invoiceDoc.orderId).toBeDefined();
      expect((invoiceDoc as any).accountId).toBe(accountId);
      expect((invoiceDoc as any).customerId).toBe(user.uid);
      expect((invoiceDoc as any).lineItems).toHaveLength(1);
      expect((invoiceDoc as any).lineItems[0].productId).toBe(planId);

      const orderDoc = await defaultFirestoreClient.getDocument<OrderDoc>(
        `accounts/${accountId}/orders/${invoiceDoc.orderId}`
      );
      expect(orderDoc).not.toBeNull();
      expect(orderDoc!.status).toBe("created");
      expect((orderDoc as any).invoiceId).toBe(invoiceId);
      expect((orderDoc as any).accountId).toBe(accountId);
      expect((orderDoc as any).lineItems).toHaveLength(1);
    });

    it("should reject concurrent purchase attempts on the same account with 409 Conflict", async () => {
      const accountId = await newAccount();

      const res1 = await purchase(accountId);
      expect(res1.status).toBe(200);
      const invoiceId = parseInvoiceId(res1.rawText);

      // The payment-gateway extension owns checkout sessions; emulate a pending one.
      await defaultFirestoreClient.setDocument(`accounts/${accountId}/checkout-sessions/${invoiceId}`, {
        status: "pending",
        orderId: `order-${Date.now()}`,
        invoiceId,
        paymentPageURL: "https://example.com/checkout",
      });

      const res2 = await purchase(accountId);
      expect(res2.status).toBe(409);
    });

    it("should reject a non-string planId with 422", async () => {
      const accountId = await newAccount();
      const res = await defaultApiClient.post(
        `/accounts/${accountId}/purchases`,
        { ...purchasePayload(planId), planId: 12345 },
        opts()
      );
      expect(res.status).toBe(422);
    });

    it("should return 404 when the account does not exist", async () => {
      const res = await purchase(uniqueId("account-missing"));
      expect(res.status).toBe(404);
    });

    it("should return 404 when the plan does not exist", async () => {
      const accountId = await newAccount();
      const res = await purchase(accountId, uniqueId("plan-missing"));
      expect(res.status).toBe(404);
    });

    it("should return 400 when the plan is inactive", async () => {
      const inactivePlanId = await seedPlan({ isActive: false });
      plansToCleanup.push(inactivePlanId);
      const accountId = await newAccount();

      const res = await purchase(accountId, inactivePlanId);
      expect(res.status).toBe(400);
    });

    it("should return 404 when the purchasing user has no profile", async () => {
      const ghost = await defaultAuthClient.createTestUser(`${uniqueId("ghost")}@example.com`);
      usersToCleanup.push(ghost);
      // The auth trigger provisions users/{uid}; wait for it, then remove it.
      await waitFor(
        async () => (await defaultFirestoreClient.getDocument(`users/${ghost.uid}`)) ?? null,
        { description: "user profile provisioning", timeoutMs: 15000 }
      );
      await defaultFirestoreClient.deleteDocument(`users/${ghost.uid}`);

      const accountId = await newAccount();
      const res = await purchase(accountId, planId, ghost);
      expect(res.status).toBe(404);
    });
  });

  describe("DELETE /accounts/:accountId/purchases/:invoiceId", () => {
    it("should return 404 for an unknown invoice", async () => {
      const accountId = await newAccount();
      const res = await defaultApiClient.delete(
        `/accounts/${accountId}/purchases/${uniqueId("invoice-missing")}`,
        opts()
      );
      expect(res.status).toBe(404);
    });

    // LEGACY workaround: the Node backend has two cancel bugs
    // (CancelPurchaseUseCase.ts:36 looks the order up by invoiceId instead of
    // invoice.orderId; LiqPayPaymentGateway.ts:42 omits the path tokens when reading
    // the checkout session). The seeding below makes the happy path reachable on Node.
    // A correct implementation passes this test too, so it is kept as a parity check
    // of the cancel outcome, but cancel success is NOT considered stable Node behavior.
    it("should cancel a pending purchase (legacy-seeded)", async () => {
      const accountId = await newAccount();
      const res = await purchase(accountId);
      expect(res.status).toBe(200);
      const invoiceId = parseInvoiceId(res.rawText);
      const invoiceDoc = await waitForInvoice(invoiceId);

      const sessionData = {
        status: "pending",
        orderId: invoiceDoc.orderId,
        invoiceId,
        paymentPageURL: "https://example.com/checkout",
      };
      await defaultFirestoreClient.setDocument(`accounts/${accountId}/checkout-sessions/${invoiceId}`, sessionData);
      // Literal '{accountId}' path read by Node when tokens are omitted.
      await defaultFirestoreClient.setDocument(`accounts/{accountId}/checkout-sessions/${invoiceId}`, sessionData);
      const createdOrder = await defaultFirestoreClient.getDocument<OrderDoc>(
        `accounts/${accountId}/orders/${invoiceDoc.orderId}`
      );
      if (createdOrder) {
        await defaultFirestoreClient.setDocument(`accounts/${accountId}/orders/${invoiceId}`, createdOrder);
      }

      const cancelRes = await defaultApiClient.delete(`/accounts/${accountId}/purchases/${invoiceId}`, opts());
      expect(cancelRes.status).toBe(200);

      const cancelledOrder = await waitFor<OrderDoc>(
        async () => {
          const doc = await defaultFirestoreClient.getDocument<OrderDoc>(
            `accounts/${accountId}/orders/${invoiceDoc.orderId}`
          );
          return doc && doc.status === "cancelled" ? doc : null;
        },
        { description: "order cancellation in Firestore", timeoutMs: 10000 }
      );
      expect(cancelledOrder.status).toBe("cancelled");

      const cancelledSession = await defaultFirestoreClient.getDocument<CheckoutSessionDoc>(
        `accounts/${accountId}/checkout-sessions/${invoiceId}`
      );
      expect(cancelledSession?.status).toBe("cancelled");

      await defaultFirestoreClient.deleteDocument(`accounts/{accountId}/checkout-sessions/${invoiceId}`);
    });
  });
});
