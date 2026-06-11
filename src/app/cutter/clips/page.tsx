"use client";

import { useState } from "react";
import {
  FolderOpen,
  Play,
  Clock,
  Zap,
  Target,
  RotateCcw,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LocalClip {
  id: string;
  title: string;
  sourceTitle: string;
  duration: string;
  cutMode: "copy" | "precise";
  createdAt: string;
}

const mockClips: LocalClip[] = [
  { id: "E000001", title: "001-5月6日-C0017", sourceTitle: "线性代数第3讲", duration: "02:15", cutMode: "copy", createdAt: "2026-06-11 14:30" },
  { id: "E000002", title: "002-5月6日-C0020", sourceTitle: "线性代数第3讲", duration: "01:45", cutMode: "copy", createdAt: "2026-06-11 14:35" },
  { id: "E000003", title: "003-5月6日-C0025", sourceTitle: "线性代数第3讲", duration: "03:30", cutMode: "precise", createdAt: "2026-06-11 14:40" },
  { id: "E000004", title: "001-5月8日-C0003", sourceTitle: "概率论第2讲", duration: "04:15", cutMode: "copy", createdAt: "2026-06-11 15:00" },
  { id: "E000005", title: "002-5月8日-C0010", sourceTitle: "概率论第2讲", duration: "02:00", cutMode: "copy", createdAt: "2026-06-11 15:10" },
  { id: "E000006", title: "001-5月10日-C0008", sourceTitle: "数值分析第2讲", duration: "01:30", cutMode: "precise", createdAt: "2026-06-11 15:20" },
];

type CutJobStatus = "running" | "done" | "failed" | "queued";

interface CutJob {
  id: string;
  sourceTitle: string;
  selectedText: string;
  mode: "极速" | "精准";
  phase: string;
  status: CutJobStatus;
}

const mockCutJobs: CutJob[] = [
  { id: "CJ20260611-0003", sourceTitle: "线性代数第3讲", selectedText: "矩阵运算包括加法...", mode: "极速", phase: "cut_media", status: "running" },
  { id: "CJ20260611-0002", sourceTitle: "概率论第2讲", selectedText: "条件概率的定义...", mode: "极速", phase: "write_project_output", status: "running" },
  { id: "CJ20260611-0001", sourceTitle: "数值分析第2讲", selectedText: "数值积分方法...", mode: "精准", phase: "done", status: "done" },
  { id: "CJ20260610-0005", sourceTitle: "高等数学第7讲", selectedText: "泰勒展开的应用...", mode: "极速", phase: "done", status: "done" },
  { id: "CJ20260610-0004", sourceTitle: "线性代数第2讲", selectedText: "向量空间基底...", mode: "极速", phase: "cut_media", status: "failed" },
  { id: "CJ20260610-0003", sourceTitle: "复变函数第1讲", selectedText: "解析函数的性质...", mode: "精准", phase: "queue_wait", status: "queued" },
];

const jobStatusConfig: Record<CutJobStatus, { label: string; color: string }> = {
  running: { label: "运行中", color: "bg-primary/10 text-primary" },
  done: { label: "完成", color: "bg-success/10 text-success" },
  failed: { label: "失败", color: "bg-destructive/10 text-destructive" },
  queued: { label: "排队中", color: "bg-warning/10 text-warning" },
};

const cutPhases = [
  "queue_wait",
  "resolve_source",
  "cut_media",
  "write_project_output",
  "preprocess_local_asset",
  "generate_cover",
  "write_manifest",
];

export default function CutterClips() {
  const [activeTab, setActiveTab] = useState<"clips" | "jobs">("clips");
  const [searchQuery, setSearchQuery] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");
  const [jobFilter, setJobFilter] = useState("all");

  const filteredClips = mockClips.filter((c) => {
    if (searchQuery && !c.title.includes(searchQuery) && !c.sourceTitle.includes(searchQuery))
      return false;
    if (projectFilter !== "all") {
      const project = c.title.split("-")[1];
      if (project !== projectFilter) return false;
    }
    return true;
  });

  const filteredJobs =
    jobFilter === "all"
      ? mockCutJobs
      : mockCutJobs.filter((j) => j.status === jobFilter);

  return (
    <div className="flex-1 p-6 space-y-4">
      {/* 标签页切换 */}
      <div className="flex items-center gap-1 bg-muted rounded-lg p-1 w-fit">
        <button
          onClick={() => setActiveTab("clips")}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
            activeTab === "clips"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          本地素材
        </button>
        <button
          onClick={() => setActiveTab("jobs")}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
            activeTab === "jobs"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          剪切任务
        </button>
      </div>

      {activeTab === "clips" ? (
        <>
          {/* 本地素材筛选 */}
          <div className="flex items-center gap-4">
            <Input
              placeholder="搜索本地素材..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-muted border-none max-w-xs"
            />
            <Select value={projectFilter} onValueChange={setProjectFilter}>
              <SelectTrigger className="w-36 bg-muted border-none">
                <SelectValue placeholder="全部项目" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部项目</SelectItem>
                <SelectItem value="5月6日">5月6日</SelectItem>
                <SelectItem value="5月8日">5月8日</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" className="gap-1.5 ml-auto">
              <FolderOpen className="w-3.5 h-3.5" />
              打开项目目录
            </Button>
          </div>

          {/* 素材卡片网格 */}
          <div className="grid grid-cols-3 gap-4">
            {filteredClips.map((clip) => (
              <Card key={clip.id} className="shadow-card hover:shadow-float transition-shadow">
                <CardContent className="p-4">
                  <div className="aspect-video bg-muted rounded-lg mb-3 flex items-center justify-center">
                    <Play className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-medium text-sm truncate">{clip.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    来源：{clip.sourceTitle}
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {clip.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      {clip.cutMode === "copy" ? (
                        <Zap className="w-3 h-3" />
                      ) : (
                        <Target className="w-3 h-3" />
                      )}
                      {clip.cutMode === "copy" ? "极速" : "精准"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2 border-t border-border">
                    <span className="text-xs text-muted-foreground">
                      {clip.createdAt}
                    </span>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" className="text-xs h-6 px-2">
                        播放
                      </Button>
                      <Button variant="ghost" size="sm" className="text-xs h-6 px-2">
                        打开目录
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* 剪切任务 */}
          <div className="flex items-center gap-4">
            <Select value={jobFilter} onValueChange={setJobFilter}>
              <SelectTrigger className="w-32 bg-muted border-none">
                <SelectValue placeholder="全部" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部</SelectItem>
                <SelectItem value="queued">排队中</SelectItem>
                <SelectItem value="running">运行中</SelectItem>
                <SelectItem value="done">已完成</SelectItem>
                <SelectItem value="failed">失败</SelectItem>
              </SelectContent>
            </Select>
            <Button size="sm" className="ml-auto">
              执行下一个任务
            </Button>
          </div>

          <Card className="shadow-card">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>任务ID</TableHead>
                    <TableHead>来源视频</TableHead>
                    <TableHead>选中文案</TableHead>
                    <TableHead className="w-16">模式</TableHead>
                    <TableHead className="w-36">阶段</TableHead>
                    <TableHead className="w-20">状态</TableHead>
                    <TableHead className="w-20 text-right">操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredJobs.map((job) => {
                    const st = jobStatusConfig[job.status];
                    return (
                      <TableRow key={job.id}>
                        <TableCell className="font-mono text-xs">
                          {job.id}
                        </TableCell>
                        <TableCell className="text-sm">{job.sourceTitle}</TableCell>
                        <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">
                          {job.selectedText}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="text-xs">
                            {job.mode}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-xs">
                          {job.phase}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className={`text-xs ${st.color}`}>
                            {st.label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          {job.status === "failed" ? (
                            <Button variant="ghost" size="sm" className="text-xs h-7 gap-1">
                              <RotateCcw className="w-3 h-3" />
                              重试
                            </Button>
                          ) : job.status === "done" ? (
                            <Button variant="ghost" size="sm" className="text-xs h-7">
                              打开目录
                            </Button>
                          ) : (
                            <Button variant="ghost" size="sm" className="text-xs h-7">
                              取消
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

          {/* 阶段说明 */}
          <Card className="shadow-card">
            <CardContent className="p-4">
              <p className="text-sm font-semibold mb-2">剪切阶段流程</p>
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {cutPhases.map((p, i) => (
                  <div key={p} className="flex items-center gap-1.5 shrink-0">
                    <span className="px-2 py-1 rounded text-[10px] font-mono bg-muted text-muted-foreground">
                      {p}
                    </span>
                    {i < cutPhases.length - 1 && (
                      <span className="text-muted-foreground text-xs">→</span>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
