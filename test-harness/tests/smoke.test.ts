import { defaultApiClient } from "../src";

describe("Smoke & Health Contract", () => {
  it("GET /echo/hello should return 200 with greeting", async () => {
    const res = await defaultApiClient.get("/echo/hello");
    expect(res.status).toBe(200);
    expect(res.rawText).toContain("Hello");
  });

  it("GET /echo/version should return 200 with version information", async () => {
    const res = await defaultApiClient.get("/echo/version");
    expect(res.status).toBe(200);
    expect(res.data).toBeDefined();
  });
});
