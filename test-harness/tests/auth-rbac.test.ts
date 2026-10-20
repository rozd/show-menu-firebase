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
