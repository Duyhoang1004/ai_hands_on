import { NextRequest, NextResponse } from "next/server";
import { listMembers } from "@/lib/members-service";
import { RoleFilterSchema } from "@/lib/schemas";

export async function GET(request: NextRequest): Promise<NextResponse> {
  const roleParam = request.nextUrl.searchParams.get("role");

  if (roleParam !== null) {
    const parsedRole = RoleFilterSchema.safeParse(roleParam);
    if (!parsedRole.success) {
      return NextResponse.json(
        { error: "Invalid role filter. Expected All, PM, BA, FE, or BE." },
        { status: 400 }
      );
    }

    return NextResponse.json(listMembers(parsedRole.data), { status: 200 });
  }

  return NextResponse.json(listMembers("All"), { status: 200 });
}
