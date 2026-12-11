import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";

describe("GET /api/v1/health", () => {
  it("should return API health status", async () => {
    const response = await request(app)
      .get("/api/v1/health");

    expect(response.status).toBe(200);

    expect(response.body).toMatchObject({
      status: "ok",
      service: "seatflow-api",
    });

    expect(response.body.timestamp).toBeDefined();
  });
});
