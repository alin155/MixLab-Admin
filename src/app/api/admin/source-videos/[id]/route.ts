import { NextRequest, NextResponse } from "next/server";

// GET /api/admin/source-videos/[id]
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  const video = {
    source_video_id: id,
    title: "5月6日-线性代数第3讲",
    relative_path: "2026-05/线性代数第3讲.mp4",
    duration_ms: 2730000,
    width: 1920,
    height: 1080,
    fps: 30,
    codec: "h264",
    file_size: 2147483648,
    content_hash: "sha256:abc123",
    preprocess_status: "ready",
    visible_to_cutters: true,
    lecturer: "张教授",
    course: "线性代数",
    category: "数学",
    tags: ["线性代数", "矩阵运算", "向量空间"],
    description: "线性代数第三讲，主要内容为矩阵运算基础",
  };

  return NextResponse.json({ ok: true, data: video });
}

// PATCH /api/admin/source-videos/[id]/metadata
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  return NextResponse.json({
    ok: true,
    data: {
      source_video_id: id,
      ...body,
      updated_at: new Date().toISOString(),
    },
  });
}
