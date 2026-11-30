import { NextRequest, NextResponse } from "next/server";
import { getMemberById } from "@/lib/members-service";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  const { id } = await context.params;
  const member = getMemberById(id);

  if (!member) {
    return NextResponse.json({ error: "Member not found" }, { status: 404 });
  }

  return NextResponse.json({ member }, { status: 200 });
}
