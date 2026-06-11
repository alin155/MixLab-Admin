"use client";

import { useState } from "react";
import { Scan, Play, Search } from "lucide-react";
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
  id: string;
  title: string;
  duration: string;
  status: VideoStatus;
  progress: string;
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

const mockVideos: SourceVideo[] = [
  { id: "V000001", title: "5月6日-线性代数第3讲", duration: "45:30", status: "ready", progress: "✓ 完成" },
  { id: "V000002", title: "5月6日-高等数学第7讲", duration: "52:15", status: "ready", progress: "✓ 完成" },
  { id: "V000123", title: "5月8日-概率论第2讲", duration: "38:45", status: "processing", progress: "处理中 67%" },
  { id: "V000124", title: "5月8日-解析几何第1讲", duration: "41:20", status: "queued", progress: "排队中" },
  { id: "V000125", title: "5月9日-数学分析第5讲", duration: "55:10", status: "failed", progress: "✗ ASR超时" },
  { id: "V000126", title: "5月9日-离散数学第3讲", duration: "48:30", status: "index-required", progress: "待发布" },
  { id: "V000127", title: "5月10日-数值分析第2讲", duration: "35:20", status: "unprocessed", progress: "未处理" },
  { id: "V000128", title: "5月10日-运筹学第4讲", duration: "42:55", status: "ready", progress: "✓ 完成" },
  { id: "V000129", title: "5月11日-复变函数第1讲", duration: "39:10", status: "processing", progress: "处理中 34%" },
  { id: "V000130", title: "5月11日-常微分方程第6讲", duration: "50:40", status: "ready", progress: "✓ 完成" },
];

export default function AdminVideos() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = mockVideos.filter((v) => {
    if (statusFilter !== "all" && v.status !== statusFilter) return false;
    if (searchQuery && !v.title.includes(searchQuery)) return false;
    return true;
  });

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
                <TableHead className="w-24">状态</TableHead>
                <TableHead className="w-28">预处理进度</TableHead>
                <TableHead className="w-24 text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((v) => {
                const cfg = statusConfig[v.status];
                return (
                  <TableRow key={v.id}>
                    <TableCell>
                      <div className="w-12 h-8 rounded bg-muted flex items-center justify-center">
                        <span className="text-xs text-muted-foreground">MP4</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{v.id}</TableCell>
                    <TableCell className="font-medium text-sm">{v.title}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {v.duration}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={`text-xs ${cfg.color}`}>
                        {cfg.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{v.progress}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="text-xs h-7">
                        {cfg.action}
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <span className="text-sm text-muted-foreground">
              1-{filtered.length} / 1,247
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
