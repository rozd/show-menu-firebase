import {
  defaultApiClient,
  defaultAuthClient,
  defaultFirestoreClient,
  TestUser,
  CreatePlanPayload,
  CreateFeaturePayload,
  PlanResponse,
  FeatureResponse,
} from "../src";

describe("Plans & Features Lifecycle Contract", () => {
  let adminUser: TestUser;
  let createdPlanId: string | null = null;
  let createdFeatureId: string | null = null;

  beforeAll(async () => {
    adminUser = await defaultAuthClient.createAdminUser(
      `plan-admin-${Date.now()}@example.com`
    );
  });

  afterAll(async () => {
    if (adminUser) await defaultAuthClient.deleteUser(adminUser.uid);
    if (createdPlanId) {
      await defaultFirestoreClient.deleteDocument(`plans/${createdPlanId}`);
    }
    if (createdFeatureId) {
      await defaultFirestoreClient.deleteDocument(`features/${createdFeatureId}`);
    }
  });

  it("should create a Feature via POST /plans/features", async () => {
    const payload: CreateFeaturePayload = {
      name: { en: "AI Menu Generator", uk: "Генератор меню ШІ" },
      description: { en: "Automated dish description generator", uk: "Автоматичний генератор описів страв" },
      category: "ai",
    };

    const res = await defaultApiClient.post<FeatureResponse>("/plans/features", payload, {
      token: adminUser.idToken,
    });

    expect(res.status).toBe(200);
    expect(res.data).toBeDefined();
    expect(res.data.id).toBeDefined();
    expect(res.data.name.en).toBe("AI Menu Generator");

    createdFeatureId = res.data.id;

    // Verify Firestore state directly (Black-box assertion)
    const doc = await defaultFirestoreClient.getDocument(`features/${createdFeatureId}`);
    expect(doc).not.toBeNull();
    expect(doc.name.en).toBe("AI Menu Generator");
  });

  it("should create a Plan via POST /plans", async () => {
    expect(createdFeatureId).not.toBeNull();

    const payload: CreatePlanPayload = {
      SKU: `SKU-${Date.now()}`,
      name: { en: "Pro Restaurant Plan", uk: "План Про для ресторанів" },
      description: { en: "Full access to all features", uk: "Повний доступ до всіх функцій" },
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
      features: [
        {
          featureId: createdFeatureId!,
          quota: {
            unit: "count",
            limit: 100,
          },
        },
      ],
    };

    const res = await defaultApiClient.post<PlanResponse>("/plans", payload, {
      token: adminUser.idToken,
    });

    expect(res.status).toBe(200);
    expect(res.data).toBeDefined();
    expect(res.data.id).toBeDefined();
    expect(res.data.SKU).toBe(payload.SKU);

    createdPlanId = res.data.id;

    // Assert Firestore document state
    const doc = await defaultFirestoreClient.getDocument(`plans/${createdPlanId}`);
    expect(doc).not.toBeNull();
    expect(doc.SKU).toBe(payload.SKU);
    expect(doc.isActive).toBe(false); // Created plans default to inactive
  });

  it("should activate a Plan via PUT /plans/:id/activate", async () => {
    expect(createdPlanId).not.toBeNull();

    const res = await defaultApiClient.put(`/plans/${createdPlanId}/activate`, undefined, {
      token: adminUser.idToken,
    });

    expect(res.status).toBe(200);

    // Verify Firestore reflects active state
    const doc = await defaultFirestoreClient.getDocument(`plans/${createdPlanId}`);
    expect(doc).not.toBeNull();
    expect(doc.isActive).toBe(true);
  });

  it("should fetch active Plan via GET /plans/:id", async () => {
    expect(createdPlanId).not.toBeNull();

    const res = await defaultApiClient.get<PlanResponse>(`/plans/${createdPlanId}`, {
      token: adminUser.idToken,
    });

    expect(res.status).toBe(200);
    expect(res.data.id).toBe(createdPlanId);
    expect(res.data.isActive).toBe(true);
  });
});
