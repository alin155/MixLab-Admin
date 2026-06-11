import { NextResponse } from "next/server";

// Mock data for library status
function getLibraryStatus() {
  return {
    total_videos: 1247,
    ready_count: 1089,
    processing_count: 23,
    failed_count: 15,
    unprocessed_count: 120,
    index_version: "v000003",
    last_index_published_at: "2026-06-11T14:30:00Z",
    library_root: "/volume1/MixLab/PublicLibrary",
  };
}

export async function GET() {
  try {
    const status = getLibraryStatus();
    return NextResponse.json({ ok: true, data: status });
  } catch {
    return NextResponse.json(
      { ok: false, error_code: "library_not_found", message: "素材库未找到" },
      { status: 404 }
    );
  }
}
