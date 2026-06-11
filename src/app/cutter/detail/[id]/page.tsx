"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { Play, Pause, Volume2, Maximize, ChevronRight, Scissors, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Segment {
  segment_id: string;
  index: number;
  begin_ms: number;
  end_ms: number;
  text: string;
}

interface VideoDetail {
  source_video_id: string;
  title: string;
  duration_ms: number;
  width: number;
  height: number;
  fps: number;
  codec: string;
  lecturer: string;
  course: string;
  tags: string[];
  segments: Segment[];
}

function formatMs(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return h > 0
    ? `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
    : `${m}:${s.toString().padStart(2, "0")}`;
}

export default function CutterDetail() {
  const params = useParams();
  const router = useRouter();
  const videoId = params.id as string;

  const [video, setVideo] = useState<VideoDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(205000); // 03:25
  const [selectedSegments, setSelectedSegments] = useState<Set<number>>(new Set());
  const [tab, setTab] = useState<"transcript" | "keyframes">("transcript");
  const [cutMode, setCutMode] = useState<"copy" | "precise">("copy");
  const [projectTitle, setProjectTitle] = useState("5月6日");
  const [submitting, setSubmitting] = useState(false);

  const fetchVideo = useCallback(async () => {
    try {
      const res = await fetch(`/api/cutter/source-videos/${videoId}`);
      const json = await res.json();
      if (json.data) {
        setVideo(json.data);
        // Set project title from video title
        const titleMatch = json.data.title?.match(/(\d+月\d+日)/);
        if (titleMatch) setProjectTitle(titleMatch[1]);
      }
    } catch (err) {
      console.error("Failed to fetch video:", err);
    } finally {
      setLoading(false);
    }
  }, [videoId]);

  useEffect(() => {
    fetchVideo();
  }, [fetchVideo]);

  const toggleSegment = (index: number) => {
    const newSelected = new Set(selectedSegments);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else if (newSelected.size === 0) {
      newSelected.add(index);
    } else {
      // Range select
      const indices = Array.from(newSelected);
      const minIdx = Math.min(...indices, index);
      const maxIdx = Math.max(...indices, index);
      for (let i = minIdx; i <= maxIdx; i++) {
        newSelected.add(i);
      }
    }
    setSelectedSegments(newSelected);
  };

  const handleCreateClip = async () => {
    if (!video || selectedSegments.size === 0) return;
    setSubmitting(true);
    try {
      const indices = Array.from(selectedSegments).sort((a, b) => a - b);
      const startSeg = video.segments[indices[0]];
      const endSeg = video.segments[indices[indices.length - 1]];
      const selectedText = indices
        .map((i) => video.segments[i].text)
        .join("");

      await fetch("/api/cutter/local-clips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source_video_id: video.source_video_id,
          start_segment_id: startSeg.segment_id,
          end_segment_id: endSeg.segment_id,
          begin_ms: startSeg.begin_ms,
          end_ms: endSeg.end_ms,
          selected_text: selectedText,
          cut_mode: cutMode,
          project_title: projectTitle,
        }),
      });
      router.push("/cutter/clips");
    } catch (err) {
      console.error("Create clip failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex gap-6">
        <div className="flex-1 space-y-4">
          <div className="aspect-video bg-muted animate-pulse rounded-xl" />
        </div>
        <div className="w-[40%] space-y-4">
          <div className="h-96 bg-muted animate-pulse rounded-xl" />
        </div>
      </div>
    );
  }

  if (!video) return <div className="text-center text-muted-foreground py-12">视频不存在</div>;

  const selectedIndices = Array.from(selectedSegments).sort((a, b) => a - b);
  const startSeg = selectedIndices.length > 0 ? video.segments[selectedIndices[0]] : null;
  const endSeg = selectedIndices.length > 0 ? video.segments[selectedIndices[selectedIndices.length - 1]] : null;
  const selectedText = selectedIndices.map((i) => video.segments[i].text).join("");

  return (
    <div className="flex gap-6">
      {/* 左栏 - 视频播放区 */}
      <div className="flex-[3] min-w-0 space-y-4">
        {/* 视频播放器 */}
        <div className="relative aspect-video bg-card rounded-xl overflow-hidden shadow-card">
          <div className="absolute inset-0 bg-black/90 flex items-center justify-center">
            <button
              className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors"
              onClick={() => setPlaying(!playing)}
            >
              {playing ? (
                <Pause className="w-8 h-8 text-white" />
              ) : (
                <Play className="w-8 h-8 text-white ml-1" />
              )}
            </button>
          </div>
          <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded">
            {formatMs(video.duration_ms)}
          </div>
          {/* 控制条 */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-3 flex items-center gap-3">
            <button onClick={() => setPlaying(!playing)}>
              {playing ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white" />}
            </button>
            <div className="flex-1 h-1 bg-white/30 rounded-full relative cursor-pointer">
              <div
                className="absolute left-0 top-0 h-full bg-primary rounded-full"
                style={{ width: `${(currentTime / video.duration_ms) * 100}%` }}
              />
            </div>
            <span className="text-white text-xs whitespace-nowrap">
              {formatMs(currentTime)} / {formatMs(video.duration_ms)}
            </span>
            <Volume2 className="w-4 h-4 text-white" />
            <Maximize className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* 视频信息 */}
        <Card className="shadow-card">
          <CardContent className="p-4">
            <h2 className="font-semibold text-lg mb-2">{video.title}</h2>
            <p className="text-sm text-muted-foreground">
              {video.lecturer} | {video.course} | {formatMs(video.duration_ms)} | {video.width}x{video.height} | {video.codec.toUpperCase()}
            </p>
            <div className="flex gap-1.5 mt-2">
              {video.tags?.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs bg-muted">{tag}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 右栏 - 文案与选段 */}
      <div className="flex-[2] min-w-0 flex flex-col">
        {/* 顶部操作栏 */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-1 bg-muted rounded-lg p-0.5">
            <button
              className={`px-3 py-1.5 rounded-md text-sm transition-colors ${tab === "transcript" ? "bg-card shadow-sm font-medium" : "text-muted-foreground"}`}
              onClick={() => setTab("transcript")}
            >
              文案段落
            </button>
            <button
              className={`px-3 py-1.5 rounded-md text-sm transition-colors ${tab === "keyframes" ? "bg-card shadow-sm font-medium" : "text-muted-foreground"}`}
              onClick={() => setTab("keyframes")}
            >
              关键帧
            </button>
          </div>
          <div className="flex gap-1 bg-muted rounded-lg p-0.5">
            <button
              className={`px-2.5 py-1 rounded-md text-xs transition-colors ${cutMode === "copy" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"}`}
              onClick={() => setCutMode("copy")}
            >
              极速剪切
            </button>
            <button
              className={`px-2.5 py-1 rounded-md text-xs transition-colors ${cutMode === "precise" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"}`}
              onClick={() => setCutMode("precise")}
            >
              精准剪切
            </button>
          </div>
        </div>

        {/* 文案段落列表 */}
        {tab === "transcript" && (
          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1" style={{ maxHeight: "calc(100vh - 360px)" }}>
            {video.segments.map((seg) => {
              const isSelected = selectedSegments.has(seg.index);
              return (
                <button
                  key={seg.segment_id}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    isSelected
                      ? "bg-primary/10 border-2 border-primary"
                      : "bg-card border-2 border-transparent hover:border-border"
                  }`}
                  onClick={() => toggleSegment(seg.index)}
                >
                  <div className="flex items-start gap-2">
                    <span className="text-xs text-muted-foreground whitespace-nowrap mt-0.5">
                      {formatMs(seg.begin_ms)} - {formatMs(seg.end_ms)}
                    </span>
                    <p className="text-sm flex-1">{seg.text}</p>
                    {isSelected && (
                      <Badge variant="secondary" className="text-xs bg-primary text-primary-foreground shrink-0">
                        已选
                      </Badge>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {tab === "keyframes" && (
          <div className="flex-1 bg-card rounded-lg p-6 flex items-center justify-center text-muted-foreground text-sm">
            关键帧功能开发中
          </div>
        )}

        {/* 选段操作区域 */}
        <Card className="shadow-card mt-3 shrink-0">
          <CardContent className="p-4 space-y-3">
            {selectedSegments.size > 0 ? (
              <>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">已选范围:</span>
                  <span className="font-mono text-primary">
                    {formatMs(startSeg!.begin_ms)} - {formatMs(endSeg!.end_ms)}
                  </span>
                  <span className="text-muted-foreground">({selectedSegments.size} 个段落)</span>
                </div>
                <p className="text-sm text-foreground/80 line-clamp-2">
                  &ldquo;{selectedText}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <Input
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                    placeholder="项目名称"
                    className="bg-muted border-none h-9 text-sm flex-1"
                  />
                  <Button size="sm" className="gap-1.5 shrink-0" onClick={handleCreateClip} disabled={submitting}>
                    {submitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Scissors className="w-3.5 h-3.5" />}
                    创建剪切片段
                  </Button>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-2">
                点击文案段落选择剪切范围（点击两段可自动选中中间段落）
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
