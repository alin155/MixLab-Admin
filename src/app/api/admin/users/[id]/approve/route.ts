import { NextRequest, NextResponse } from "next/server";

// POST /api/admin/cutter-users/[id]/approve
export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return NextResponse.json({
    ok: true,
    data: {
      id,
      status: "approved",
      message: `用户 ${id} 已通过审核`,
    },
  });
}
