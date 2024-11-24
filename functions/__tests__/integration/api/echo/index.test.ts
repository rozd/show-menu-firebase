import * as request from "supertest";

import app from "../../../../src/app";

describe("Echo Endpoints", () => {
  test("GET /api/v1/echo/hello", async () => {
    const res = await request(app).get("/api/v1/echo/hello");
    expect(res.status).toBe(200);
    expect(res.body).toEqual("Hello from Firebase!");
  });
})
