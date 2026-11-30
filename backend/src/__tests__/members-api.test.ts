import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../app.js";

describe("Backend API (US-02)", () => {
  const app = createApp();

  it("GET /health returns 200 ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  it("GET /api/members returns 4 members (PM, BA, FE, BE) and team contact email", async () => {
    const res = await request(app).get("/api/members");
    expect(res.status).toBe(200);
    expect(res.body.team.contactEmail).toBe("nguyenduyhoang100406@gmail.com");
    expect(res.body.members).toHaveLength(4);
    expect(res.body.members.map((m: { role: string }) => m.role)).toEqual([
      "PM",
      "BA",
      "FE",
      "BE",
    ]);
  });

  it("GET /api/members?role=FE filters members by role", async () => {
    const res = await request(app).get("/api/members?role=FE");
    expect(res.status).toBe(200);
    expect(res.body.members).toHaveLength(1);
    expect(res.body.members[0].id).toBe("fe-01");
  });

  it("GET /api/members?role=INVALID returns 400", async () => {
    const res = await request(app).get("/api/members?role=INVALID");
    expect(res.status).toBe(400);
  });

  it("GET /api/members/:id returns 200 for valid id and 404 for unknown id", async () => {
    const okRes = await request(app).get("/api/members/be-01");
    expect(okRes.status).toBe(200);
    expect(okRes.body.member.role).toBe("BE");

    const notFoundRes = await request(app).get("/api/members/unknown");
    expect(notFoundRes.status).toBe(404);
  });
});
