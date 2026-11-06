import {
  defaultApiClient,
  defaultAuthClient,
  defaultFirestoreClient,
  apiCreateFeature,
  apiCreatePlan,
  isClientError,
  uniqueId,
  TestUser,
  PlanResponse,
  FeatureResponse,
} from "../src";

/**
 * Covers the remaining admin Plan/Feature endpoints:
 *   PUT /plans/:id, PUT /plans/:id/deactivate, PUT /plans/:id/features,
 *   DELETE /plans/:id/features/:featureId, PUT /plans/features/:featureId
 *
 * Error paths only assert a 4xx: the exact code (Node returns 400 for every
 * plans error) is not a contract the Vapor port needs to reproduce.
 */
describe("Plans & Features Management Contract", () => {
  let admin: TestUser;
  let featureA: FeatureResponse;
  let featureB: FeatureResponse;
  let plan: PlanResponse;
  const featureIds: string[] = [];
  const planIds: string[] = [];

  const opts = () => ({ token: admin.idToken });

  beforeAll(async () => {
    admin = await defaultAuthClient.createAdminUser(`plan-mgmt-${uniqueId("a")}@example.com`);
    featureA = await apiCreateFeature(admin);
    featureB = await apiCreateFeature(admin, { category: "technicalSupport" });
    featureIds.push(featureA.id, featureB.id);
    plan = await apiCreatePlan(admin, featureA.id);
    planIds.push(plan.id);
  });

  afterAll(async () => {
    for (const id of planIds) await defaultFirestoreClient.deleteDocument(`plans/${id}`);
    for (const id of featureIds) await defaultFirestoreClient.deleteDocument(`features/${id}`);
    if (admin) await defaultAuthClient.deleteUser(admin.uid);
  });

  describe("Plan updates", () => {
    it("PUT /plans/:id should update name and description", async () => {
      const res = await defaultApiClient.put<PlanResponse>(
        `/plans/${plan.id}`,
        { name: { en: "Renamed Plan" }, description: { en: "New description" } },
        opts()
      );
      expect(res.status).toBe(200);
      expect(res.data.name.en).toBe("Renamed Plan");

      const doc = await defaultFirestoreClient.getDocument(`plans/${plan.id}`);
      expect(doc).not.toBeNull();
      expect(doc.name.en).toBe("Renamed Plan");
      expect(doc.description.en).toBe("New description");
      expect(doc.SKU).toBe(plan.SKU); // untouched
    });

    it("PUT /plans/:id/deactivate should deactivate an active plan", async () => {
      expect((await defaultApiClient.put(`/plans/${plan.id}/activate`, undefined, opts())).status).toBe(200);
      expect((await defaultFirestoreClient.getDocument(`plans/${plan.id}`)).isActive).toBe(true);

      const res = await defaultApiClient.put(`/plans/${plan.id}/deactivate`, undefined, opts());
      expect(res.status).toBe(200);
      expect((await defaultFirestoreClient.getDocument(`plans/${plan.id}`)).isActive).toBe(false);
    });

    it("activate/deactivate should be idempotent", async () => {
      const first = await defaultApiClient.put(`/plans/${plan.id}/deactivate`, undefined, opts());
      const second = await defaultApiClient.put(`/plans/${plan.id}/deactivate`, undefined, opts());
      expect(first.status).toBe(200);
      expect(second.status).toBe(200);
      expect((await defaultFirestoreClient.getDocument(`plans/${plan.id}`)).isActive).toBe(false);
    });
  });

  describe("Plan feature membership", () => {
    it("PUT /plans/:id/features should add a feature to the plan", async () => {
      const res = await defaultApiClient.put<PlanResponse>(
        `/plans/${plan.id}/features`,
        { featureId: featureB.id, quota: { unit: "level", limit: 3 } },
        opts()
      );
      expect(res.status).toBe(200);
      expect(res.data.features?.map((f) => f.featureId).sort()).toEqual(
        [featureA.id, featureB.id].sort()
      );

      const doc = await defaultFirestoreClient.getDocument(`plans/${plan.id}`);
      const added = doc.features.find((f: any) => f.featureId === featureB.id);
      expect(added).toBeDefined();
      expect(added.quota).toEqual({ unit: "level", limit: 3 });
    });

    it("PUT /plans/:id/features should reject a duplicate feature", async () => {
      const res = await defaultApiClient.put(
        `/plans/${plan.id}/features`,
        { featureId: featureB.id, quota: { unit: "level", limit: 9 } },
        opts()
      );
      expect(isClientError(res.status)).toBe(true);

      const doc = await defaultFirestoreClient.getDocument(`plans/${plan.id}`);
      expect(doc.features).toHaveLength(2);
    });

    it("DELETE /plans/:id/features/:featureId should remove a feature", async () => {
      const res = await defaultApiClient.delete(`/plans/${plan.id}/features/${featureB.id}`, opts());
      expect(res.status).toBe(200);

      const doc = await defaultFirestoreClient.getDocument(`plans/${plan.id}`);
      expect(doc.features.map((f: any) => f.featureId)).toEqual([featureA.id]);
    });

    it("DELETE /plans/:id/features/:featureId should reject removing a feature the plan does not have", async () => {
      const res = await defaultApiClient.delete(`/plans/${plan.id}/features/${featureB.id}`, opts());
      expect(isClientError(res.status)).toBe(true);
    });

    it("DELETE /plans/:id/features/:featureId should reject removing the last feature", async () => {
      const res = await defaultApiClient.delete(`/plans/${plan.id}/features/${featureA.id}`, opts());
      expect(isClientError(res.status)).toBe(true);

      const doc = await defaultFirestoreClient.getDocument(`plans/${plan.id}`);
      expect(doc.features).toHaveLength(1);
    });
  });

  describe("Feature updates", () => {
    it("PUT /plans/features/:featureId should update name and description", async () => {
      const res = await defaultApiClient.put<FeatureResponse>(
        `/plans/features/${featureA.id}`,
        { name: { en: "Renamed Feature" }, description: { en: "Updated" } },
        opts()
      );
      expect(res.status).toBe(200);
      expect(res.data.id).toBe(featureA.id);
      expect(res.data.name.en).toBe("Renamed Feature");

      const doc = await defaultFirestoreClient.getDocument(`features/${featureA.id}`);
      expect(doc.name.en).toBe("Renamed Feature");
      expect(doc.category).toBe(featureA.category); // untouched
    });
  });

  describe("Error handling (client errors only)", () => {
    const missing = () => `plan-does-not-exist-${Date.now()}`;

    it("GET /plans/:id for an unknown id should be a client error", async () => {
      const res = await defaultApiClient.get(`/plans/${missing()}`, opts());
      expect(isClientError(res.status)).toBe(true);
    });

    it("PUT /plans/:id for an unknown id should be a client error", async () => {
      const res = await defaultApiClient.put(
        `/plans/${missing()}`,
        { name: { en: "x" }, description: { en: "y" } },
        opts()
      );
      expect(isClientError(res.status)).toBe(true);
    });

    it("PUT /plans/:id/activate and /deactivate for an unknown id should be client errors", async () => {
      const id = missing();
      expect(isClientError((await defaultApiClient.put(`/plans/${id}/activate`, undefined, opts())).status)).toBe(true);
      expect(isClientError((await defaultApiClient.put(`/plans/${id}/deactivate`, undefined, opts())).status)).toBe(true);
    });

    it("PUT /plans/features/:featureId for an unknown id should be a client error", async () => {
      const res = await defaultApiClient.put(
        `/plans/features/feature-missing-${Date.now()}`,
        { name: { en: "x" } },
        opts()
      );
      expect(isClientError(res.status)).toBe(true);
    });

    it("POST /plans with no prices should be a client error and create nothing", async () => {
      const sku = uniqueId("SKU-INVALID");
      const res = await defaultApiClient.post(
        "/plans",
        {
          SKU: sku,
          name: { en: "Bad" },
          description: { en: "Bad" },
          isActive: false,
          features: [{ featureId: featureA.id, quota: { unit: "count", limit: 1 } }],
        },
        opts()
      );
      expect(isClientError(res.status)).toBe(true);
      const found = await defaultFirestoreClient.queryCollection("plans", "SKU", "==", sku);
      expect(found).toHaveLength(0);
    });

    it("POST /plans with an invalid localized name should be a client error", async () => {
      const res = await defaultApiClient.post(
        "/plans",
        {
          SKU: uniqueId("SKU-INVALID"),
          name: {},
          description: { en: "Bad" },
          isActive: false,
          prices: [
            {
              duration: "monthly",
              price: { amount: 1, currencyName: "USD", currencySymbol: "$", currencyBase: 100, currencyDigits: 2 },
            },
          ],
          features: [{ featureId: featureA.id, quota: { unit: "count", limit: 1 } }],
        },
        opts()
      );
      expect(isClientError(res.status)).toBe(true);
    });

    it("POST /plans/features without a name should be a client error", async () => {
      const res = await defaultApiClient.post(
        "/plans/features",
        { category: "ai", description: null },
        opts()
      );
      expect(isClientError(res.status)).toBe(true);
    });
  });
});
