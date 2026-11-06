import { defaultApiClient, defaultAuthClient, TestUser } from "../src";

describe("Authentication & RBAC Contracts", () => {
  let regularUser: TestUser;
  let adminUser: TestUser;

  beforeAll(async () => {
    const timestamp = Date.now();
    regularUser = await defaultAuthClient.createTestUser(`regular-${timestamp}@example.com`);
    adminUser = await defaultAuthClient.createAdminUser(`admin-${timestamp}@example.com`);
  });

  afterAll(async () => {
    if (regularUser) await defaultAuthClient.deleteUser(regularUser.uid);
    if (adminUser) await defaultAuthClient.deleteUser(adminUser.uid);
  });

  describe("Authentication Gate", () => {
    it("should reject requests without Authorization header with 401", async () => {
      const res = await defaultApiClient.get("/plans");
      expect(res.status).toBe(401);
    });

    it("should reject requests with invalid Bearer token with 401", async () => {
      const res = await defaultApiClient.get("/plans", { token: "invalid.jwt.token" });
      expect(res.status).toBe(401);
    });
  });

  describe("Authentication Gate (/accounts)", () => {
    const protectedRoutes: Array<[string, "get" | "post" | "delete", string]> = [
      ["POST purchases", "post", "/accounts/some-account/purchases"],
      ["DELETE purchases", "delete", "/accounts/some-account/purchases/invoice-x"],
      ["DELETE subscriptions", "delete", "/accounts/some-account/subscriptions/sub-x"],
    ];

    it.each(protectedRoutes)("%s should reject missing token with 401", async (_n, method, path) => {
      const res = method === "post"
        ? await defaultApiClient.post(path, {})
        : await defaultApiClient[method](path);
      expect(res.status).toBe(401);
    });

    it.each(protectedRoutes)("%s should reject invalid token with 401", async (_n, method, path) => {
      const opts = { token: "invalid.jwt.token" };
      const res = method === "post"
        ? await defaultApiClient.post(path, {}, opts)
        : await defaultApiClient[method](path, opts);
      expect(res.status).toBe(401);
    });
  });

  describe("Role-Based Authorization Gate (all /plans routes)", () => {
    const planRoutes: Array<[string, "get" | "post" | "put" | "delete", string]> = [
      ["POST /plans", "post", "/plans"],
      ["GET /plans/:id", "get", "/plans/p1"],
      ["PUT /plans/:id", "put", "/plans/p1"],
      ["PUT /plans/:id/activate", "put", "/plans/p1/activate"],
      ["PUT /plans/:id/deactivate", "put", "/plans/p1/deactivate"],
      ["PUT /plans/:id/features", "put", "/plans/p1/features"],
      ["DELETE /plans/:id/features/:featureId", "delete", "/plans/p1/features/f1"],
      ["POST /plans/features", "post", "/plans/features"],
      ["PUT /plans/features/:featureId", "put", "/plans/features/f1"],
    ];

    it.each(planRoutes)("%s should forbid a regular user with 403", async (_n, method, path) => {
      const opts = { token: regularUser.idToken };
      const res =
        method === "get" || method === "delete"
          ? await defaultApiClient[method](path, opts)
          : await defaultApiClient[method](path, {}, opts);
      expect(res.status).toBe(403);
    });
  });

  describe("Role-Based Authorization Gate (/plans)", () => {
    it("should forbid regular user without admin claims with 403", async () => {
      const res = await defaultApiClient.get("/plans/non-existent-plan", {
        token: regularUser.idToken,
      });
      expect(res.status).toBe(403);
    });

    it("should allow admin user through the authorization gate", async () => {
      const res = await defaultApiClient.get("/plans/non-existent-plan", {
        token: adminUser.idToken,
      });
      // Admin is authorized, so we expect a domain response (e.g. 400 or 404), NOT 401 or 403
      expect(res.status).not.toBe(401);
      expect(res.status).not.toBe(403);
    });
  });
});
