"use client";

import { useState } from "react";
import {
  Play,
  Square,
  Upload,
  Circle,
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

const phases = [
  "ffprobe读取信息",
  "音频提取",
  "ASR转写",
  "生成文案",
  "字幕生成",
  "关键帧提取",
  "封面生成",
];

type JobStatus = "processing" | "done" | "failed" | "queued";

interface PreprocessJob {
  id: string;
  videoId: string;
  title: string;
  phase: string;
  duration: string;
  status: JobStatus;
}

const mockJobs: PreprocessJob[] = [
  { id: "JOB-20260611-003", videoId: "V000130", title: "常微分方程第6讲", phase: "ASR转写", duration: "3m 20s", status: "processing" },
  { id: "JOB-20260611-002", videoId: "V000129", title: "复变函数第1讲", phase: "生成封面", duration: "2m 15s", status: "processing" },
  { id: "JOB-20260611-001", videoId: "V000128", title: "运筹学第4讲", phase: "完成", duration: "8m 45s", status: "done" },
  { id: "JOB-20260610-008", videoId: "V000126", title: "离散数学第3讲", phase: "完成", duration: "6m 30s", status: "done" },
  { id: "JOB-20260610-007", videoId: "V000125", title: "数学分析第5讲", phase: "ASR转写", duration: "5m 10s", status: "failed" },
  { id: "JOB-20260610-006", videoId: "V000124", title: "解析几何第1讲", phase: "等待中", duration: "-", status: "queued" },
  { id: "JOB-20260610-005", videoId: "V000123", title: "概率论第2讲", phase: "ASR转写", duration: "1m 50s", status: "processing" },
  { id: "JOB-20260610-004", videoId: "V000122", title: "线性代数第2讲", phase: "完成", duration: "7m 20s", status: "done" },
];

const statusStyle: Record<JobStatus, { label: string; color: string }> = {
  processing: { label: "处理中", color: "bg-primary/10 text-primary" },
  done: { label: "完成", color: "bg-success/10 text-success" },
  failed: { label: "失败", color: "bg-destructive/10 text-destructive" },
  queued: { label: "排队中", color: "bg-warning/10 text-warning" },
};

export default function AdminPreprocess() {
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all" ? mockJobs : mockJobs.filter((j) => j.status === filter);

  return (
    <div className="space-y-4">
      {/* 标题区 */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">预处理监控</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            批量入队未处理
          </Button>
          <Button variant="outline" size="sm">
            批量重试失败
          </Button>
        </div>
      </div>

      {/* Worker 状态卡片 */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="shadow-card">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Circle className="w-2.5 h-2.5 fill-success text-success" />
              <span className="text-sm font-semibold">预处理 Worker</span>
            </div>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">状态</span>
                <span className="text-success font-medium">运行中</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">并发数</span>
                <span className="font-medium">1</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">已处理</span>
                <span className="font-medium">1,089</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">运行时间</span>
                <span className="font-medium">2h 34m</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Circle className="w-2.5 h-2.5 fill-muted-foreground text-muted-foreground" />
              <span className="text-sm font-semibold">索引发布</span>
            </div>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">状态</span>
                <span className="text-muted-foreground font-medium">空闲</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">当前版本</span>
                <span className="font-medium">v000003</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">上次发布</span>
                <span className="font-medium">2026-06-11 14:30</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-5">
            <p className="text-sm font-semibold mb-3">操作控制</p>
            <div className="space-y-2">
              <Button
                size="sm"
                className="w-full gap-1.5 bg-success hover:bg-success/90 text-white"
              >
                <Play className="w-3.5 h-3.5" />
                启动预处理
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="w-full gap-1.5 text-destructive hover:text-destructive"
              >
                <Square className="w-3.5 h-3.5" />
                停止预处理
              </Button>
              <Button size="sm" className="w-full gap-1.5">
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
                  {f === "all" ? "全部" : f === "processing" ? "处理中" : f === "done" ? "已完成" : "失败"}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>任务ID</TableHead>
                <TableHead className="w-24">视频ID</TableHead>
                <TableHead>标题</TableHead>
                <TableHead className="w-24">阶段</TableHead>
                <TableHead className="w-20">耗时</TableHead>
                <TableHead className="w-20">状态</TableHead>
                <TableHead className="w-20 text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((j) => {
                const st = statusStyle[j.status];
                return (
                  <TableRow key={j.id}>
                    <TableCell className="font-mono text-xs">{j.id}</TableCell>
                    <TableCell className="font-mono text-xs">{j.videoId}</TableCell>
                    <TableCell className="font-medium text-sm">{j.title}</TableCell>
                    <TableCell className="text-sm">{j.phase}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {j.duration}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={`text-xs ${st.color}`}>
                        {st.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="text-xs h-7">
                        {j.status === "failed" ? "重试" : j.status === "processing" || j.status === "queued" ? "取消" : "查看"}
                      </Button>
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
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {phases.map((p, i) => (
              <div key={p} className="flex items-center gap-2 shrink-0">
                <div
                  className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                    i < 3
                      ? "bg-primary/10 text-primary"
                      : i === 3
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {p}
                </div>
                {i < phases.length - 1 && (
                  <span className="text-muted-foreground text-xs">→</span>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
