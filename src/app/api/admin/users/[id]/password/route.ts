import { NextResponse } from "next/server";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { password } = body;

  if (!password || password.length < 4) {
    return NextResponse.json(
      { ok: false, error_code: "invalid_password", message: "密码长度至少4位" },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    data: { id, message: `用户 ${id} 密码已更新` },
  });
}
