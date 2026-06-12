import { NextResponse } from "next/server";

function getDashboardMetrics() {
  return {
    total_videos: 1247,
    ready_count: 1089,
    processing_count: 23,
    failed_count: 15,
    queued_count: 120,
    unprocessed_count: 120,
    preprocess_progress: 87,
    index_version: "v000003",
    library_root: "/volume1/MixLab/PublicLibrary",
    recent_activities: [
      { time: "14:30", description: "发布索引 v000003，包含 12 条新素材", status: "success" },
      { time: "14:15", description: "预处理完成 V001247", status: "success" },
      { time: "14:02", description: "预处理失败 V001230 - ASR 调用超时", status: "error" },
      { time: "13:45", description: "扫描发现 3 个新视频", status: "success" },
      { time: "13:30", description: "预处理完成 V001245", status: "success" },
    ],
    health_checks: {
      library_directory: true,
      ffmpeg: true,
      asr_key: true,
    },
  };
}

export async function GET() {
  const metrics = getDashboardMetrics();
  return NextResponse.json({ ok: true, data: metrics });
}
