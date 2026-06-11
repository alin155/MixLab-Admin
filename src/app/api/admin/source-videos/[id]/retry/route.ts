import { NextRequest, NextResponse } from "next/server";

// POST /api/admin/source-videos/[id]/retry
export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return NextResponse.json({
    ok: true,
    data: {
      source_video_id: id,
      preprocess_status: "queued",
      message: `视频 ${id} 已重新加入预处理队列`,
    },
  });
}
