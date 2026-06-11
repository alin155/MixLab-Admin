import { NextRequest, NextResponse } from "next/server";

// GET /api/cutter/local-clips
export async function GET() {
  return NextResponse.json({
    schema_version: "1.0",
    data: {
      items: [
        { export_clip_id: "E000001", title: "001-5月6日-C0017", source_title: "5月6日-线性代数第3讲", begin_ms: 205000, end_ms: 340000, duration_text: "02:15", cut_mode: "copy", project_title: "5月6日", created_at: "2026-06-11 14:30" },
        { export_clip_id: "E000002", title: "002-5月6日-C0020", source_title: "5月6日-线性代数第3讲", begin_ms: 495000, end_ms: 600000, duration_text: "01:45", cut_mode: "copy", project_title: "5月6日", created_at: "2026-06-11 14:35" },
        { export_clip_id: "E000003", title: "003-5月6日-C0025", source_title: "5月6日-线性代数第3讲", begin_ms: 750000, end_ms: 960000, duration_text: "03:30", cut_mode: "precise", project_title: "5月6日", created_at: "2026-06-11 14:40" },
        { export_clip_id: "E000004", title: "001-5月8日-C0003", source_title: "5月8日-概率论第2讲", begin_ms: 120000, end_ms: 375000, duration_text: "04:15", cut_mode: "copy", project_title: "5月8日", created_at: "2026-06-11 15:00" },
        { export_clip_id: "E000005", title: "002-5月8日-C0010", source_title: "5月8日-概率论第2讲", begin_ms: 600000, end_ms: 720000, duration_text: "02:00", cut_mode: "copy", project_title: "5月8日", created_at: "2026-06-11 15:05" },
        { export_clip_id: "E000006", title: "001-5月10日-C0008", source_title: "5月10日-数值分析第2讲", begin_ms: 300000, end_ms: 390000, duration_text: "01:30", cut_mode: "precise", project_title: "5月10日", created_at: "2026-06-11 15:20" },
      ],
      total: 6,
    },
  });
}

// POST /api/cutter/local-clips
export async function POST(request: Request) {
  const body = await request.json();

  return NextResponse.json({
    schema_version: "1.0",
    data: {
      export_clip_id: `E${String(Date.now()).slice(-6)}`,
      ...body,
      created_at: new Date().toISOString(),
      status: "pending",
    },
  });
}
