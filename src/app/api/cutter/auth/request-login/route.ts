import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { device } = body;

  // 本地可信模式：DESKTOP-ZJ01 为可信设备
  const trustedDevices = ["DESKTOP-ZJ01"];
  const isTrusted = trustedDevices.includes(device);

  return NextResponse.json({
    schema_version: "1.0",
    data: {
      trusted: isTrusted,
      session_token: isTrusted ? `token-${Date.now()}` : undefined,
      message: isTrusted ? "本机已自动认证" : "登录申请已提交，等待管理员审核",
    },
  });
}
