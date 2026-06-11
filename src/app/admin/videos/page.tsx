"use client";

import { useState, useEffect, useCallback } from "react";
import { Scan, Play, Search, RotateCcw } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type VideoStatus =
  | "ready"
  | "processing"
  | "queued"
  | "failed"
  | "index-required"
  | "unprocessed";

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
  preprocess_status: VideoStatus;
  visible_to_cutters: boolean;
  lecturer?: string;
  course?: string;
}

const statusConfig: Record<
  VideoStatus,
  { label: string; color: string; action: string }
> = {
  ready: { label: "Ready", color: "bg-success/10 text-success", action: "查看详情" },
  processing: { label: "处理中", color: "bg-primary/10 text-primary", action: "查看详情" },
  queued: { label: "排队中", color: "bg-warning/10 text-warning", action: "查看详情" },
  failed: { label: "失败", color: "bg-destructive/10 text-destructive", action: "重试" },
  "index-required": { label: "待发布", color: "bg-purple-500/10 text-purple-600", action: "发布" },
  unprocessed: { label: "未处理", color: "bg-muted text-muted-foreground", action: "入队" },
};

function formatDuration(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function formatFileSize(bytes: number): string {
  if (bytes >= 1073741824) return `${(bytes / 1073741824).toFixed(1)} GB`;
  if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(0)} MB`;
  return `${(bytes / 1024).toFixed(0)} KB`;
}

export default function AdminVideos() {
  const [videos, setVideos] = useState<SourceVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchVideos = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/source-videos");
      const json = await res.json();
      if (json.ok) {
        setVideos(json.data.items);
      }
    } catch (err) {
      console.error("Failed to fetch videos:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  const handleAction = async (videoId: string, status: VideoStatus) => {
    setActionLoading(videoId);
    try {
      let url = "";
      if (status === "unprocessed") {
        url = `/api/admin/source-videos/${videoId}/queue`;
      } else if (status === "failed") {
        url = `/api/admin/source-videos/${videoId}/retry`;
      } else if (status === "index-required") {
        url = `/api/admin/source-videos/${videoId}/queue`;
      }
      if (url) {
        const res = await fetch(url, { method: "POST" });
        const json = await res.json();
        if (json.ok) {
          setVideos((prev) =>
            prev.map((v) =>
              v.source_video_id === videoId
                ? { ...v, preprocess_status: "queued" as VideoStatus }
                : v
            )
          );
        }
      }
    } catch (err) {
      console.error("Action failed:", err);
    } finally {
      setActionLoading(null);
    }
  };

  const filtered = videos.filter((v) => {
    if (statusFilter !== "all" && v.preprocess_status !== statusFilter) return false;
    if (searchQuery && !v.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">原视频管理</h1>
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-10 bg-muted animate-pulse rounded" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 标题区 */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">原视频管理</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Scan className="w-3.5 h-3.5" />
            扫描素材库
          </Button>
          <Button size="sm" className="gap-1.5">
            <Play className="w-3.5 h-3.5" />
            批量入队
          </Button>
        </div>
      </div>

      {/* 筛选栏 */}
      <Card className="shadow-card">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-36 bg-muted border-none">
                <SelectValue placeholder="状态筛选" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="unprocessed">未处理</SelectItem>
                <SelectItem value="queued">排队中</SelectItem>
                <SelectItem value="processing">处理中</SelectItem>
                <SelectItem value="index-required">待发布</SelectItem>
                <SelectItem value="ready">Ready</SelectItem>
                <SelectItem value="failed">失败</SelectItem>
              </SelectContent>
            </Select>
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="搜索视频标题"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-muted border-none pl-9"
              />
            </div>
            <span className="text-sm text-muted-foreground ml-auto">
              共 {filtered.length} 个视频
            </span>
          </div>
        </CardContent>
      </Card>

      {/* 视频列表 */}
      <Card className="shadow-card">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-16">封面</TableHead>
                <TableHead className="w-24">视频ID</TableHead>
                <TableHead>标题</TableHead>
                <TableHead className="w-20">时长</TableHead>
                <TableHead className="w-20">大小</TableHead>
                <TableHead className="w-24">状态</TableHead>
                <TableHead className="w-24 text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((v) => {
                const cfg = statusConfig[v.preprocess_status];
                return (
                  <TableRow key={v.source_video_id}>
                    <TableCell>
                      <div className="w-12 h-8 rounded bg-muted flex items-center justify-center">
                        <span className="text-xs text-muted-foreground">MP4</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{v.source_video_id}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{v.title}</p>
                        {(v.lecturer || v.course) && (
                          <p className="text-xs text-muted-foreground">
                            {[v.lecturer, v.course].filter(Boolean).join(" | ")}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDuration(v.duration_ms)}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatFileSize(v.file_size)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={`text-xs ${cfg.color}`}>
                        {cfg.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {(v.preprocess_status === "unprocessed" || v.preprocess_status === "failed" || v.preprocess_status === "index-required") ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs h-7"
                          disabled={actionLoading === v.source_video_id}
                          onClick={() => handleAction(v.source_video_id, v.preprocess_status)}
                        >
                          {actionLoading === v.source_video_id ? (
                            <span className="flex items-center gap-1">
                              <RotateCcw className="w-3 h-3 animate-spin" />
                              处理中
                            </span>
                          ) : (
                            cfg.action
                          )}
                        </Button>
                      ) : (
                        <Button variant="ghost" size="sm" className="text-xs h-7">
                          {cfg.action}
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <span className="text-sm text-muted-foreground">
              显示 {filtered.length} / {videos.length} 个视频
            </span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>
                上一页
              </Button>
              <Button variant="outline" size="sm">
                下一页
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
