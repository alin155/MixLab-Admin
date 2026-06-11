import { NextRequest, NextResponse } from "next/server";

// GET /api/cutter/source-videos/[id]
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return NextResponse.json({
    schema_version: "1.0",
    data: {
      source_video_id: id,
      title: "5月6日-线性代数第3讲",
      relative_path: "2026-spring/linear-algebra-03.mp4",
      duration_ms: 2730000,
      width: 1920,
      height: 1080,
      fps: 30,
      codec: "h264",
      file_size: 2147483648,
      lecturer: "张教授",
      course: "线性代数",
      category: "数学",
      tags: ["线性代数", "矩阵运算", "向量空间"],
      segments: [
        { segment_id: "S001", index: 0, begin_ms: 0, end_ms: 45000, text: "大家好，今天我们来讲线性代数中的矩阵运算" },
        { segment_id: "S002", index: 1, begin_ms: 45000, end_ms: 130000, text: "矩阵是线性代数中最基本的概念之一" },
        { segment_id: "S003", index: 2, begin_ms: 130000, end_ms: 205000, text: "首先我们来看矩阵的定义" },
        { segment_id: "S004", index: 3, begin_ms: 205000, end_ms: 340000, text: "矩阵运算包括加法、减法和乘法" },
        { segment_id: "S005", index: 4, begin_ms: 340000, end_ms: 495000, text: "让我们通过一个例子来理解矩阵乘法" },
        { segment_id: "S006", index: 5, begin_ms: 495000, end_ms: 750000, text: "接下来讨论矩阵的逆" },
        { segment_id: "S007", index: 6, begin_ms: 750000, end_ms: 900000, text: "逆矩阵存在的条件是矩阵必须可逆" },
        { segment_id: "S008", index: 7, begin_ms: 900000, end_ms: 1125000, text: "下面我们练习几道题目" },
      ],
    },
  });
}
