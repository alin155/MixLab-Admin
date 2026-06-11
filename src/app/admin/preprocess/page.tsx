"use client";

import { useState, useEffect, useCallback } from "react";
import {
  PlayCircle,
  StopCircle,
  Upload,
  RotateCcw,
  Play,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface PreprocessJob {
  job_id: string;
  source_video_id: string;
  title: string;
  stage: string;
  duration: string;
  status: "processing" | "done" | "failed" | "queued";
}

const stageLabels: Record<string, string> = {
  waiting: "等待中",
  probe: "ffprobe",
  extract_audio: "音频提取",
  asr: "ASR转写",
  transcript: "生成文案",
  subtitles: "字幕生成",
  keyframes: "关键帧提取",
  cover: "封面生成",
  done: "完成",
};

const statusConfig: Record<string, { label: string; color: string }> = {
  processing: { label: "处理中", color: "bg-primary/10 text-primary" },
  done: { label: "完成", color: "bg-success/10 text-success" },
  failed: { label: "失败", color: "bg-destructive/10 text-destructive" },
  queued: { label: "排队中", color: "bg-warning/10 text-warning" },
};

const pipelineStages = [
  "probe",
  "extract_audio",
  "asr",
  "transcript",
  "subtitles",
  "keyframes",
  "cover",
];

export default function AdminPreprocess() {
  const [jobs, setJobs] = useState<PreprocessJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchJobs = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/preprocess/jobs");
      const json = await res.json();
      if (json.ok) {
        setJobs(json.data.items);
      }
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const filtered = filter === "all" ? jobs : jobs.filter((j) => j.status === filter);

  if (loading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">预处理监控</h1>
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="shadow-card">
              <CardContent className="p-5"><div className="h-20 bg-muted animate-pulse rounded" /></CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 标题区 */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">预处理监控</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Play className="w-3.5 h-3.5" />
            批量入队未处理
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <RotateCcw className="w-3.5 h-3.5" />
            批量重试失败
          </Button>
        </div>
      </div>

      {/* Worker 状态卡片 */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm font-medium">预处理 Worker</span>
              <Badge variant="secondary" className="bg-success/10 text-success text-xs">运行中</Badge>
            </div>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p>并发数: <span className="text-foreground">1</span></p>
              <p>已处理: <span className="text-foreground">{jobs.filter((j) => j.status === "done").length}</span></p>
              <p>运行时间: <span className="text-foreground">2h 34m</span></p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-muted-foreground" />
              <span className="text-sm font-medium">索引发布</span>
              <Badge variant="secondary" className="bg-muted text-muted-foreground text-xs">空闲</Badge>
            </div>
            <div className="space-y-1 text-sm text-muted-foreground">
              <p>当前版本: <span className="text-foreground">v000003</span></p>
              <p>上次发布: <span className="text-foreground">2026-06-11 14:30</span></p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-medium">操作控制</span>
            </div>
            <div className="flex flex-col gap-2">
              <Button size="sm" className="gap-1.5 bg-success hover:bg-success/90 text-white">
                <PlayCircle className="w-3.5 h-3.5" />
                启动预处理
              </Button>
              <Button size="sm" variant="outline" className="gap-1.5 text-destructive hover:text-destructive">
                <StopCircle className="w-3.5 h-3.5" />
                停止预处理
              </Button>
              <Button size="sm" variant="outline" className="gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                立即发布索引
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 预处理任务列表 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">预处理任务</CardTitle>
            <div className="flex gap-1">
              {["all", "processing", "done", "failed"].map((f) => (
                <Button
                  key={f}
                  variant={filter === f ? "default" : "ghost"}
                  size="sm"
                  className="text-xs h-7"
                  onClick={() => setFilter(f)}
                >
                  {f === "all" ? "全部" : statusConfig[f]?.label || f}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-36">任务ID</TableHead>
                <TableHead className="w-24">视频ID</TableHead>
                <TableHead>标题</TableHead>
                <TableHead className="w-24">阶段</TableHead>
                <TableHead className="w-20">耗时</TableHead>
                <TableHead className="w-20">状态</TableHead>
                <TableHead className="w-20 text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((job) => {
                const cfg = statusConfig[job.status];
                return (
                  <TableRow key={job.job_id}>
                    <TableCell className="font-mono text-xs">{job.job_id}</TableCell>
                    <TableCell className="font-mono text-xs">{job.source_video_id}</TableCell>
                    <TableCell className="text-sm">{job.title}</TableCell>
                    <TableCell className="text-sm">{stageLabels[job.stage] || job.stage}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{job.duration}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={`text-xs ${cfg.color}`}>
                        {cfg.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {job.status === "failed" ? (
                        <Button variant="ghost" size="sm" className="text-xs h-7">
                          重试
                        </Button>
                      ) : job.status === "processing" ? (
                        <Button variant="ghost" size="sm" className="text-xs h-7 text-destructive">
                          取消
                        </Button>
                      ) : (
                        <Button variant="ghost" size="sm" className="text-xs h-7">
                          查看
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 预处理阶段说明 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">预处理阶段</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 overflow-x-auto">
            {pipelineStages.map((stage, i) => (
              <div key={stage} className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-primary/10 text-primary">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {stageLabels[stage]}
                </div>
                {i < pipelineStages.length - 1 && (
                  <span className="text-muted-foreground">→</span>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
