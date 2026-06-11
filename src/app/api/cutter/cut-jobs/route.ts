import { NextResponse } from "next/server";

// GET /api/cutter/cut-jobs
export async function GET() {
  return NextResponse.json({
    schema_version: "1.0",
    data: {
      items: [
        { job_id: "CJ20260611-0003", source_title: "线性代数第3讲", selected_text: "矩阵运算包括加法...", cut_mode: "copy", stage: "cut_media", status: "running" },
        { job_id: "CJ20260611-0002", source_title: "概率论第2讲", selected_text: "条件概率的定义...", cut_mode: "copy", stage: "write_project_output", status: "running" },
        { job_id: "CJ20260611-0001", source_title: "数值分析第2讲", selected_text: "数值积分方法...", cut_mode: "precise", stage: "done", status: "done" },
        { job_id: "CJ20260610-0005", source_title: "高等数学第7讲", selected_text: "泰勒展开的应用...", cut_mode: "copy", stage: "done", status: "done" },
        { job_id: "CJ20260610-0004", source_title: "线性代数第2讲", selected_text: "向量空间基底...", cut_mode: "copy", stage: "cut_media", status: "failed" },
        { job_id: "CJ20260610-0003", source_title: "复变函数第1讲", selected_text: "解析函数的性质...", cut_mode: "precise", stage: "queue_wait", status: "queued" },
      ],
      total: 6,
    },
  });
}

// POST /api/cutter/cut-jobs
export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    schema_version: "1.0",
    data: {
      job_id: `CJ${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${String(Math.floor(Math.random() * 9999)).padStart(4, "0")}`,
      ...body,
      status: "queued",
      stage: "queue_wait",
      created_at: new Date().toISOString(),
    },
  });
}
