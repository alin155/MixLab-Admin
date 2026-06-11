import { NextResponse } from "next/server";

// GET /api/admin/doctor/report
export async function GET() {
  return NextResponse.json({
    ok: true,
    data: {
      run_at: "2026-06-11 15:00:00",
      library: {
        root_exists: true,
        source_videos_exists: true,
        mixlab_library_exists: true,
        current_json_exists: true,
        current_json_valid: true,
        ready_count: 1089,
        disk_space_gb: 15,
        disk_space_warning: true,
      },
      environment: {
        ffmpeg: { available: true, path: "/usr/local/bin/ffmpeg", version: "v6.0" },
        ffprobe: { available: true, path: "/usr/local/bin/ffprobe", version: "v6.0" },
        asr_key: { configured: true, provider: "DashScope" },
        admin_api: { running: true, port: 3889 },
        admin_worker: { running: true, pid: 12345 },
      },
      index: {
        current_version: "v000003",
        index_file_exists: true,
        sqlite_integrity: true,
        ready_in_index: 1089,
        ready_in_library: 1089,
        consistent: true,
      },
    },
  });
}

// POST /api/admin/doctor/run
export async function POST() {
  return NextResponse.json({
    ok: true,
    data: {
      message: "诊断已启动",
      run_at: new Date().toISOString(),
    },
  });
}
