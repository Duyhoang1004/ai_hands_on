import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET as getMembersRoute } from "@/app/api/members/route";
import { GET as getMemberByIdRoute } from "@/app/api/members/[id]/route";
import { getMemberById, getTeamData, listMembers } from "@/lib/members-service";
import { MembersResponseSchema, MemberDetailResponseSchema } from "@/lib/schemas";

describe("US-02: Members Service & API Contract", () => {
  it("validates seed data with all 4 roles (PM, BA, FE, BE) and contact email", () => {
    const data = getTeamData();
    expect(data.team.contactEmail).toBe("nguyenduyhoang100406@gmail.com");
    expect(data.members).toHaveLength(4);
    expect(data.members.map((m) => m.role)).toEqual(["PM", "BA", "FE", "BE"]);
    for (const member of data.members) {
      expect(member.featuredProjects[0]?.name).toBe("Profile Website giới thiệu Team");
    }
  });

  it("filters members by role correctly", () => {
    expect(listMembers("All").members).toHaveLength(4);
    const feOnly = listMembers("FE").members;
    expect(feOnly).toHaveLength(1);
    expect(feOnly[0]?.id).toBe("fe-01");
  });

  it("GET /api/members returns 200 and valid schema", async () => {
    const req = new NextRequest("http://localhost:3000/api/members");
    const res = await getMembersRoute(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    const parsed = MembersResponseSchema.parse(json);
    expect(parsed.members).toHaveLength(4);
  });

  it("GET /api/members?role=PM filters to PM only", async () => {
    const req = new NextRequest("http://localhost:3000/api/members?role=PM");
    const res = await getMembersRoute(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    const parsed = MembersResponseSchema.parse(json);
    expect(parsed.members).toHaveLength(1);
    expect(parsed.members[0]?.role).toBe("PM");
  });

  it("GET /api/members?role=INVALID returns 400", async () => {
    const req = new NextRequest("http://localhost:3000/api/members?role=INVALID");
    const res = await getMembersRoute(req);
    expect(res.status).toBe(400);
  });

  it("GET /api/members/:id returns 200 for existing member and 404 for unknown id", async () => {
    const foundRes = await getMemberByIdRoute(
      new NextRequest("http://localhost:3000/api/members/be-01"),
      { params: Promise.resolve({ id: "be-01" }) }
    );
    expect(foundRes.status).toBe(200);
    const foundJson = await foundRes.json();
    const parsed = MemberDetailResponseSchema.parse(foundJson);
    expect(parsed.member.role).toBe("BE");

    expect(getMemberById("non-existent")).toBeNull();
    const notFoundRes = await getMemberByIdRoute(
      new NextRequest("http://localhost:3000/api/members/non-existent"),
      { params: Promise.resolve({ id: "non-existent" }) }
    );
    expect(notFoundRes.status).toBe(404);
  });
});
