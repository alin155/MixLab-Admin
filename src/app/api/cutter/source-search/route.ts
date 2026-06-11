import { NextRequest, NextResponse } from "next/server";

// GET /api/cutter/source-search?query=&limit=
export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const query = decodeURIComponent(url.searchParams.get("query") || "");
    const limit = parseInt(url.searchParams.get("limit") || "20", 10);

    const results = [
    {
      source_video_id: "V000001",
      title: "5月6日-线性代数第3讲",
      lecturer: "张教授",
      course: "线性代数",
      duration_ms: 2730000,
      match_text: `今天我们来讲${query}中的矩阵运算`,
      match_begin_ms: 205000,
      match_end_ms: 340000,
    },
    {
      source_video_id: "V000002",
      title: "5月8日-线性代数第4讲",
      lecturer: "张教授",
      course: "线性代数",
      duration_ms: 3135000,
      match_text: `${query}的向量空间是`,
      match_begin_ms: 730000,
      match_end_ms: 870000,
    },
    {
      source_video_id: "V000003",
      title: "5月10日-线性代数复习",
      lecturer: "张教授",
      course: "线性代数",
      duration_ms: 3320000,
      match_text: `回顾${query}的核心概念`,
      match_begin_ms: 65000,
      match_end_ms: 200000,
    },
    {
      source_video_id: "V000004",
      title: "5月6日-高等数学第7讲",
      lecturer: "李教授",
      course: "高等数学",
      duration_ms: 3135000,
      match_text: `这个定理与${query}中的`,
      match_begin_ms: 1540000,
      match_end_ms: 1635000,
    },
    {
      source_video_id: "V000005",
      title: "5月12日-数值分析第2讲",
      lecturer: "王教授",
      course: "数值分析",
      duration_ms: 2120000,
      match_text: `数值方法在${query}方程组`,
      match_begin_ms: 510000,
      match_end_ms: 645000,
    },
    {
      source_video_id: "V000006",
      title: "5月14日-应用数学第3讲",
      lecturer: "赵教授",
      course: "应用数学",
      duration_ms: 2890000,
      match_text: `${query}在工程中的应用`,
      match_begin_ms: 1215000,
      match_end_ms: 1350000,
    },
  ];

  return NextResponse.json({
    schema_version: "1.0",
    data: {
      query,
      limit,
      items: results.slice(0, limit),
      total: results.length,
    },
  });
  } catch {
    return NextResponse.json(
      { schema_version: "1.0", data: { query: "", limit: 20, items: [], total: 0 } },
      { status: 200 }
    );
  }
}
