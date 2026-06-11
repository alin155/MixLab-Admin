import { NextRequest, NextResponse } from "next/server";

interface SourceVideo {
  source_video_id: string;
  title: string;
  relative_path: string;
  duration_ms: number;
  width: number;
  height: number;
  fps: number;
  codec: string;
  file_size: number;
  preprocess_status: string;
  visible_to_cutters: boolean;
  lecturer: string;
  course: string;
}

const mockVideos: SourceVideo[] = [
  { source_video_id: "V000001", title: "5月6日-线性代数第3讲", relative_path: "2026-05/线性代数第3讲.mp4", duration_ms: 2730000, width: 1920, height: 1080, fps: 30, codec: "h264", file_size: 2147483648, preprocess_status: "ready", visible_to_cutters: true, lecturer: "张教授", course: "线性代数" },
  { source_video_id: "V000002", title: "5月6日-高等数学第7讲", relative_path: "2026-05/高等数学第7讲.mp4", duration_ms: 3135000, width: 1920, height: 1080, fps: 30, codec: "h264", file_size: 2576980377, preprocess_status: "ready", visible_to_cutters: true, lecturer: "李教授", course: "高等数学" },
  { source_video_id: "V000123", title: "5月8日-概率论第2讲", relative_path: "2026-05/概率论第2讲.mp4", duration_ms: 2325000, width: 1920, height: 1080, fps: 30, codec: "h264", file_size: 1825361100, preprocess_status: "processing", visible_to_cutters: false, lecturer: "王教授", course: "概率论" },
  { source_video_id: "V000124", title: "5月8日-解析几何第1讲", relative_path: "2026-05/解析几何第1讲.mp4", duration_ms: 2480000, width: 1920, height: 1080, fps: 30, codec: "h264", file_size: 1932735283, preprocess_status: "queued", visible_to_cutters: false, lecturer: "赵教授", course: "解析几何" },
  { source_video_id: "V000125", title: "5月9日-数学分析第5讲", relative_path: "2026-05/数学分析第5讲.mp4", duration_ms: 3310000, width: 1920, height: 1080, fps: 30, codec: "h264", file_size: 2684354560, preprocess_status: "failed", visible_to_cutters: false, lecturer: "孙教授", course: "数学分析" },
  { source_video_id: "V000126", title: "5月9日-离散数学第3讲", relative_path: "2026-05/离散数学第3讲.mp4", duration_ms: 2910000, width: 1920, height: 1080, fps: 30, codec: "h264", file_size: 2365585305, preprocess_status: "index-required", visible_to_cutters: false, lecturer: "周教授", course: "离散数学" },
  { source_video_id: "V000127", title: "5月10日-数值分析第2讲", relative_path: "2026-05/数值分析第2讲.mp4", duration_ms: 2120000, width: 1920, height: 1080, fps: 30, codec: "h264", file_size: 1610612736, preprocess_status: "unprocessed", visible_to_cutters: false, lecturer: "吴教授", course: "数值分析" },
  { source_video_id: "V000128", title: "5月10日-运筹学第4讲", relative_path: "2026-05/运筹学第4讲.mp4", duration_ms: 2575000, width: 1920, height: 1080, fps: 30, codec: "h264", file_size: 2040109465, preprocess_status: "ready", visible_to_cutters: true, lecturer: "郑教授", course: "运筹学" },
];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const search = searchParams.get("search");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");

  let filtered = [...mockVideos];

  if (status && status !== "all") {
    filtered = filtered.filter((v) => v.preprocess_status === status);
  }
  if (search) {
    filtered = filtered.filter((v) => v.title.includes(search));
  }

  const total = filtered.length;
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return NextResponse.json({
    ok: true,
    data: {
      items,
      total,
      page,
      limit,
    },
  });
}
