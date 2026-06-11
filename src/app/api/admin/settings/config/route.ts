import { NextResponse } from "next/server";

// GET /api/admin/settings/config
export async function GET() {
  return NextResponse.json({
    ok: true,
    data: {
      asr_provider: "dashscope",
      asr_configured: true,
      audio_mode: "mp3_16k_mono_64k",
      source_folders: [
        { id: "sf-001", name: "默认素材目录", path: "/volume1/MixLab/PublicLibrary/source-videos", enabled: true },
        { id: "sf-002", name: "外部课程录像", path: "/volume1/Courses/2026-Spring", enabled: true },
      ],
      runtime_policy: {
        preprocess_concurrency: 1,
        auto_scan: false,
        auto_queue: false,
        auto_publish_index: true,
        poll_interval_seconds: 60,
      },
    },
  });
}

// PATCH /api/admin/settings/config
export async function PATCH(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    ok: true,
    data: {
      ...body,
      updated_at: new Date().toISOString(),
    },
  });
}
