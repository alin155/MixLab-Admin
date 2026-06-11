import { NextResponse } from "next/server";

// GET /api/admin/preprocess/jobs
export async function GET() {
  const jobs = [
    { job_id: "JOB-20260611-003", source_video_id: "V000130", title: "常微分方程第6讲", stage: "asr", duration: "3m 20s", status: "processing" },
    { job_id: "JOB-20260611-002", source_video_id: "V000129", title: "复变函数第1讲", stage: "cover", duration: "2m 15s", status: "processing" },
    { job_id: "JOB-20260611-001", source_video_id: "V000128", title: "运筹学第4讲", stage: "done", duration: "8m 45s", status: "done" },
    { job_id: "JOB-20260610-008", source_video_id: "V000126", title: "离散数学第3讲", stage: "done", duration: "6m 30s", status: "done" },
    { job_id: "JOB-20260610-007", source_video_id: "V000125", title: "数学分析第5讲", stage: "asr", duration: "5m 10s", status: "failed" },
    { job_id: "JOB-20260610-006", source_video_id: "V000124", title: "解析几何第1讲", stage: "waiting", duration: "-", status: "queued" },
    { job_id: "JOB-20260610-005", source_video_id: "V000123", title: "概率论第2讲", stage: "asr", duration: "1m 50s", status: "processing" },
    { job_id: "JOB-20260610-004", source_video_id: "V000122", title: "线性代数第2讲", stage: "done", duration: "7m 20s", status: "done" },
  ];

  return NextResponse.json({
    ok: true,
    data: {
      items: jobs,
      total: jobs.length,
      supervisor: {
        status: "running",
        concurrency: 1,
        processed: 1089,
        uptime: "2h 34m",
      },
    },
  });
}
