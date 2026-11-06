import { defaultApiClient } from "../src";

const METHODS = ["get", "post", "put", "patch", "delete"] as const;

describe("Smoke & Health Contract", () => {
  it("GET /echo/hello should return 200 with greeting", async () => {
    const res = await defaultApiClient.get("/echo/hello");
    expect(res.status).toBe(200);
    expect(res.rawText).toContain("Hello");
  });

  it("GET /echo/version should return 200 with version information", async () => {
    const res = await defaultApiClient.get("/echo/version");
    expect(res.status).toBe(200);
    expect(res.rawText.length).toBeGreaterThan(0);
  });

  describe.each(["hello", "echo", "version"])("/echo/%s is public and method-agnostic", (route) => {
    it.each(METHODS)(`%s /echo/${route} should return 200 without a token`, async (method) => {
      const res =
        method === "get" || method === "delete"
          ? await defaultApiClient[method](`/echo/${route}`)
          : await defaultApiClient[method](`/echo/${route}`, { ping: "pong" });
      expect(res.status).toBe(200);
    });
  });

  it("GET /echo/environment should return 200 with a JSON object", async () => {
    const res = await defaultApiClient.get("/echo/environment");
    expect(res.status).toBe(200);
    expect(typeof res.data).toBe("object");
    expect(res.data).not.toBeNull();
  });
});
