"use client";

import { useState } from "react";
import {
  Play,
  Pause,
  Volume2,
  Maximize,
  Tag,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface TranscriptSegment {
  id: string;
  timeStart: string;
  timeEnd: string;
  text: string;
  beginMs: number;
  endMs: number;
}

const segments: TranscriptSegment[] = [
  { id: "seg-1", timeStart: "00:00", timeEnd: "00:45", text: "大家好，今天我们来讲线性代数中的矩阵运算", beginMs: 0, endMs: 45000 },
  { id: "seg-2", timeStart: "00:45", timeEnd: "02:10", text: "矩阵是线性代数中最基本的概念之一", beginMs: 45000, endMs: 130000 },
  { id: "seg-3", timeStart: "02:10", timeEnd: "03:25", text: "首先我们来看矩阵的定义...", beginMs: 130000, endMs: 205000 },
  { id: "seg-4", timeStart: "03:25", timeEnd: "05:40", text: "矩阵运算包括加法、减法和乘法", beginMs: 205000, endMs: 340000 },
  { id: "seg-5", timeStart: "05:40", timeEnd: "08:15", text: "让我们通过一个例子来理解矩阵乘法", beginMs: 340000, endMs: 495000 },
  { id: "seg-6", timeStart: "08:15", timeEnd: "12:30", text: "接下来讨论矩阵的逆...", beginMs: 495000, endMs: 750000 },
  { id: "seg-7", timeStart: "12:30", timeEnd: "15:00", text: "逆矩阵存在的条件是矩阵必须可逆", beginMs: 750000, endMs: 900000 },
  { id: "seg-8", timeStart: "15:00", timeEnd: "18:45", text: "下面我们练习几道题目", beginMs: 900000, endMs: 1125000 },
];

export default function CutterDetail() {
  const [selectedIds, setSelectedIds] = useState<string[]>(["seg-4", "seg-5"]);
  const [activeTab, setActiveTab] = useState<"transcript" | "keyframes">("transcript");
  const [cutMode, setCutMode] = useState<"copy" | "precise">("copy");
  const [isPlaying, setIsPlaying] = useState(false);
  const [projectName, setProjectName] = useState("5月6日");

  const handleSegmentClick = (segId: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(segId)) {
        return prev.filter((id) => id !== segId);
      }
      if (prev.length === 0) {
        return [segId];
      }
      // Range select: select all segments between first selected and clicked
      const firstId = prev[0];
      const firstIdx = segments.findIndex((s) => s.id === firstId);
      const clickedIdx = segments.findIndex((s) => s.id === segId);
      const start = Math.min(firstIdx, clickedIdx);
      const end = Math.max(firstIdx, clickedIdx);
      return segments.slice(start, end + 1).map((s) => s.id);
    });
  };

  const selectedSegments = segments.filter((s) => selectedIds.includes(s.id));
  const selectedText = selectedSegments.map((s) => s.text).join("");
  const beginMs = selectedSegments.length > 0 ? selectedSegments[0].beginMs : 0;
  const endMs =
    selectedSegments.length > 0
      ? selectedSegments[selectedSegments.length - 1].endMs
      : 0;

  const formatMs = (ms: number) => {
    const totalSec = Math.floor(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  return (
    <div className="flex-1 flex gap-6 p-6 min-h-0">
      {/* 左栏 - 视频播放区 */}
      <div className="w-[60%] space-y-4">
        {/* 视频播放器 */}
        <div className="relative aspect-video bg-black/90 rounded-xl overflow-hidden flex items-center justify-center">
          <Button
            variant="ghost"
            size="sm"
            className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 text-white"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? (
              <Pause className="w-8 h-8" />
            ) : (
              <Play className="w-8 h-8 ml-1" />
            )}
          </Button>
          <span className="absolute top-3 right-3 text-xs text-white/70 bg-black/50 px-2 py-1 rounded">
            45:30
          </span>
        </div>

        {/* 播放控制 */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="w-8 h-8 p-0" onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: "7.6%" }} />
          </div>
          <span className="text-xs text-muted-foreground font-mono">
            {formatMs(beginMs)} / 45:30
          </span>
          <Volume2 className="w-4 h-4 text-muted-foreground" />
          <div className="w-16 h-1.5 bg-muted rounded-full">
            <div className="h-full bg-foreground/30 rounded-full" style={{ width: "70%" }} />
          </div>
          <Maximize className="w-4 h-4 text-muted-foreground cursor-pointer" />
        </div>

        {/* 视频信息 */}
        <Card className="shadow-card">
          <CardContent className="p-4">
            <h2 className="font-semibold">5月6日-线性代数第3讲</h2>
            <p className="text-sm text-muted-foreground mt-1">
              张教授 | 线性代数 | 45:30 | 1920x1080 | H.264
            </p>
            <div className="flex gap-2 mt-2">
              {["线性代数", "矩阵运算", "向量空间"].map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 右栏 - 文案与选段 */}
      <div className="w-[40%] flex flex-col min-h-0">
        {/* 标签页 + 模式切换 */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-1">
            <Button
              variant={activeTab === "transcript" ? "default" : "ghost"}
              size="sm"
              className="text-xs h-7"
              onClick={() => setActiveTab("transcript")}
            >
              文案段落
            </Button>
            <Button
              variant={activeTab === "keyframes" ? "default" : "ghost"}
              size="sm"
              className="text-xs h-7"
              onClick={() => setActiveTab("keyframes")}
            >
              关键帧
            </Button>
          </div>
          <div className="flex gap-1 bg-muted rounded-lg p-0.5">
            <button
              onClick={() => setCutMode("copy")}
              className={`px-3 py-1 rounded-md text-xs transition-colors ${
                cutMode === "copy"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              极速剪切
            </button>
            <button
              onClick={() => setCutMode("precise")}
              className={`px-3 py-1 rounded-md text-xs transition-colors ${
                cutMode === "precise"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              精准剪切
            </button>
          </div>
        </div>

        {/* 文案段落列表 */}
        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
          {segments.map((seg) => {
            const isSelected = selectedIds.includes(seg.id);
            return (
              <div
                key={seg.id}
                onClick={() => handleSegmentClick(seg.id)}
                className={`p-3 rounded-lg cursor-pointer transition-colors border-2 ${
                  isSelected
                    ? "border-primary bg-primary/5"
                    : "border-transparent hover:bg-muted"
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-muted-foreground">
                    {seg.timeStart} - {seg.timeEnd}
                  </span>
                  {isSelected && (
                    <Badge className="text-[10px] h-4 px-1.5 bg-primary/10 text-primary">
                      已选中
                    </Badge>
                  )}
                </div>
                <p className="text-sm leading-relaxed">{seg.text}</p>
              </div>
            );
          })}
        </div>

        {/* 选段操作区域 */}
        <div className="mt-3 p-4 bg-muted/50 rounded-xl border border-border space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">
              已选范围：{formatMs(beginMs)} - {formatMs(endMs)}
            </span>
            <span className="text-xs text-muted-foreground">
              {selectedIds.length} 个段落
            </span>
          </div>
          {selectedText && (
            <p className="text-xs text-muted-foreground line-clamp-2">
              {selectedText}
            </p>
          )}
          <div className="flex items-center gap-2">
            <Input
              placeholder="项目名称"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="bg-muted border-none h-9 text-sm flex-1"
            />
            <Button size="sm" className="shrink-0">
              创建剪切片段
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
