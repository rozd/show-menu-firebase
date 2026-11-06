import { defaultApiClient } from "./clients/api-client";
import { defaultFirestoreClient, admin } from "./clients/firestore-client";
import { TestUser } from "./clients/auth-client";
import {
  CreateFeaturePayload,
  CreatePlanPayload,
  FeatureResponse,
  PlanResponse,
} from "./contracts/plans.contract";
import { PurchaseSubscriptionPayload } from "./contracts/subscriptions.contract";

/** Unique, collision-free id/suffix for emails, SKUs and Firestore ids. */
export function uniqueId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
}

/** Asserts a status is a client error (4xx) without pinning the exact code. */
export function isClientError(status: number): boolean {
  return status >= 400 && status < 500;
}

// ---------------------------------------------------------------------------
// Plans & features (created through the public API, as an admin)
// ---------------------------------------------------------------------------

export async function apiCreateFeature(
  admin: TestUser,
  overrides: Partial<CreateFeaturePayload> = {}
): Promise<FeatureResponse> {
  const payload: CreateFeaturePayload = {
    name: { en: "Test Feature", uk: "Тестова функція" },
    description: { en: "Feature for tests", uk: "Функція для тестів" },
    category: "ai",
    ...overrides,
  };
  const res = await defaultApiClient.post<FeatureResponse>("/plans/features", payload, {
    token: admin.idToken,
  });
  if (res.status !== 200) {
    throw new Error(`Fixture: create feature failed (${res.status}): ${res.rawText}`);
  }
  return res.data;
}

export async function apiCreatePlan(
  admin: TestUser,
  featureId: string,
  overrides: Partial<CreatePlanPayload> = {}
): Promise<PlanResponse> {
  const payload: CreatePlanPayload = {
    SKU: uniqueId("SKU"),
    name: { en: "Test Plan", uk: "Тестовий план" },
    description: { en: "Plan for tests", uk: "План для тестів" },
    isActive: false,
    prices: [
      {
        duration: "monthly",
        price: {
          amount: 2900,
          currencyName: "USD",
          currencySymbol: "$",
          currencyBase: 100,
          currencyDigits: 2,
        },
      },
    ],
    features: [{ featureId, quota: { unit: "count", limit: 100 } }],
    ...overrides,
  };
  const res = await defaultApiClient.post<PlanResponse>("/plans", payload, {
    token: admin.idToken,
  });
  if (res.status !== 200) {
    throw new Error(`Fixture: create plan failed (${res.status}): ${res.rawText}`);
  }
  return res.data;
}

// ---------------------------------------------------------------------------
// Purchase flow (plan/account seeded directly in Firestore)
// ---------------------------------------------------------------------------

/** Price in API-payload shape; matches the plan seeded by {@link seedPlan}. */
export const SEEDED_PRICE: PurchaseSubscriptionPayload["price"] = {
  duration: "monthly",
  price: {
    amount: 100,
    currencyName: "USD",
    currencySymbol: "$",
    currencyBase: 100,
    currencyDigits: 2,
  },
};

export function purchasePayload(planId: string): PurchaseSubscriptionPayload {
  return { planId, price: SEEDED_PRICE };
}

/** Seeds a plan in the persistence shape the backend reads. Returns its id. */
export async function seedPlan(options: { isActive?: boolean } = {}): Promise<string> {
  const planId = uniqueId("plan-test");
  await defaultFirestoreClient.setDocument(`plans/${planId}`, {
    id: planId,
    SKU: uniqueId("TEST-SKU"),
    name: { en: "Silver Plan" },
    description: { en: "Test plan" },
    isActive: options.isActive ?? true,
    createdAt: admin.firestore.Timestamp.now(),
    updatedAt: admin.firestore.Timestamp.now(),
    prices: [
      {
        duration: "monthly",
        price: {
          amount: 100,
          currency: { name: "USD", symbol: "$", base: 100, digits: 2 },
        },
      },
    ],
    features: [{ featureId: "feature-test", quota: { unit: "count", limit: 100 } }],
  });
  return planId;
}

/** Seeds an account owned by `user`. Returns its id. */
export async function seedAccount(user: TestUser): Promise<string> {
  const accountId = uniqueId("account");
  await defaultFirestoreClient.setDocument(`accounts/${accountId}`, {
    creator: user.uid,
    name: "Test Account",
    createdAt: admin.firestore.Timestamp.now(),
    updatedAt: admin.firestore.Timestamp.now(),
  });
  await defaultFirestoreClient.setDocument(`users/${user.uid}/roles/owner`, {
    accountIds: [accountId],
  });
  return accountId;
}

export async function cleanupAccount(accountId: string): Promise<void> {
  for (const sub of ["checkout-sessions", "orders", "subscriptions", "permissions"]) {
    await defaultFirestoreClient.clearCollection(`accounts/${accountId}/${sub}`);
  }
  await defaultFirestoreClient.deleteDocument(`accounts/${accountId}`);
}

export async function cleanupInvoice(invoiceId: string): Promise<void> {
  await defaultFirestoreClient.clearCollection(`invoices/${invoiceId}/statuses`);
  await defaultFirestoreClient.deleteDocument(`invoices/${invoiceId}`);
}

/** The purchase endpoint returns the invoice id as (possibly quoted) plain text. */
export function parseInvoiceId(rawText: string): string {
  return rawText.replace(/^"|"$/g, "");
}
