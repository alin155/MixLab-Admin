"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, FolderOpen, Play, ExternalLink, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface LocalClip {
  export_clip_id: string;
  title: string;
  source_title: string;
  begin_ms: number;
  end_ms: number;
  duration_text: string;
  cut_mode: "copy" | "precise";
  project_title: string;
  created_at: string;
}

interface CutJob {
  job_id: string;
  source_title: string;
  selected_text: string;
  cut_mode: "copy" | "precise";
  stage: string;
  status: "pending" | "running" | "done" | "failed" | "cancelled" | "queued";
}

export default function CutterClips() {
  const [tab, setTab] = useState<"clips" | "jobs">("clips");
  const [clips, setClips] = useState<LocalClip[]>([]);
  const [jobs, setJobs] = useState<CutJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [projectFilter, setProjectFilter] = useState("all");
  const [jobFilter, setJobFilter] = useState("all");

  const fetchClips = useCallback(async () => {
    try {
      const res = await fetch("/api/cutter/local-clips");
      const json = await res.json();
      if (json.data?.items) setClips(json.data.items);
    } catch (err) {
      console.error("Failed to fetch clips:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchJobs = useCallback(async () => {
    try {
      const res = await fetch("/api/cutter/cut-jobs");
      const json = await res.json();
      if (json.data?.items) setJobs(json.data.items);
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
    }
  }, []);

  useEffect(() => {
    fetchClips();
    fetchJobs();
  }, [fetchClips, fetchJobs]);

  const filteredClips = clips.filter((clip) => {
    if (projectFilter !== "all" && clip.project_title !== projectFilter) return false;
    if (searchQuery && !clip.title.toLowerCase().includes(searchQuery.toLowerCase()) && !clip.source_title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const filteredJobs = jobs.filter((job) => {
    if (jobFilter !== "all" && job.status !== jobFilter) return false;
    return true;
  });

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    running: "bg-blue-100 text-blue-800",
    done: "bg-green-100 text-green-800",
    failed: "bg-red-100 text-red-800",
    cancelled: "bg-gray-100 text-gray-800",
    queued: "bg-yellow-100 text-yellow-800",
  };

  const stageLabels: Record<string, string> = {
    queue_wait: "排队等待",
    resolve_source: "读取源素材",
    cut_media: "剪切/重编码",
    write_project_output: "写入交付目录",
    preprocess_local_asset: "本地素材预处理",
    generate_cover: "生成封面",
    write_manifest: "写入清单",
    done: "完成",
    waiting: "等待中",
    asr: "ASR转写",
    cover: "生成封面",
  };

  const projects = [...new Set(clips.map((c) => c.project_title))];

  if (loading) {
    return (
      <div className="grid grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="shadow-card">
            <CardContent className="p-4"><div className="h-32 bg-muted animate-pulse rounded" /></CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 标签页切换 */}
      <div className="flex gap-1 bg-muted rounded-lg p-1 w-fit">
        <button
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${tab === "clips" ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          onClick={() => setTab("clips")}
        >
          本地素材
        </button>
        <button
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${tab === "jobs" ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          onClick={() => setTab("jobs")}
        >
          剪切任务
        </button>
      </div>

      {/* 本地素材视图 */}
      {tab === "clips" && (
        <>
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索本地素材..."
                className="bg-card border-border pl-9 h-9 text-sm"
              />
            </div>
            <Select value={projectFilter} onValueChange={setProjectFilter}>
              <SelectTrigger className="w-36 bg-card border-border h-9 text-sm">
                <SelectValue placeholder="全部项目" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部项目</SelectItem>
                {projects.map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" className="gap-1.5">
              <FolderOpen className="w-3.5 h-3.5" />
              打开项目目录
            </Button>
          </div>

          {filteredClips.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              暂无本地素材
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {filteredClips.map((clip) => (
                <Card key={clip.export_clip_id} className="shadow-card hover:shadow-float transition-shadow">
                  <CardContent className="p-4">
                    {/* 封面 */}
                    <div className="w-full aspect-video bg-muted rounded-lg mb-3 flex items-center justify-center">
                      <Play className="w-8 h-8 text-muted-foreground/40" />
                    </div>
                    <h3 className="font-semibold text-sm mb-1 truncate">{clip.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2 truncate">来源: {clip.source_title}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <span>{clip.duration_text}</span>
                      <span>|</span>
                      <span>{clip.cut_mode === "copy" ? "极速" : "精准"}</span>
                      <span>|</span>
                      <span>{clip.created_at}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 text-xs gap-1">
                        <Play className="w-3 h-3" /> 播放
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 text-xs gap-1">
                        <ExternalLink className="w-3 h-3" /> 打开目录
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </>
      )}

      {/* 剪切任务视图 */}
      {tab === "jobs" && (
        <>
          <div className="flex items-center gap-3">
            <Select value={jobFilter} onValueChange={setJobFilter}>
              <SelectTrigger className="w-36 bg-card border-border h-9 text-sm">
                <SelectValue placeholder="全部状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部状态</SelectItem>
                <SelectItem value="queued">排队中</SelectItem>
                <SelectItem value="running">运行中</SelectItem>
                <SelectItem value="done">已完成</SelectItem>
                <SelectItem value="failed">失败</SelectItem>
              </SelectContent>
            </Select>
            <Button size="sm" className="gap-1.5">
              <Loader2 className="w-3.5 h-3.5" />
              执行下一个任务
            </Button>
          </div>

          <Card className="shadow-card">
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-3 font-medium text-muted-foreground">任务ID</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">来源视频</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">选中文案</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">模式</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">阶段</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">状态</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredJobs.map((job) => (
                    <tr key={job.job_id} className="border-b border-border/50 hover:bg-muted/50">
                      <td className="p-3 font-mono text-xs">{job.job_id}</td>
                      <td className="p-3">{job.source_title}</td>
                      <td className="p-3 max-w-[200px] truncate text-muted-foreground">{job.selected_text}</td>
                      <td className="p-3">{job.cut_mode === "copy" ? "极速" : "精准"}</td>
                      <td className="p-3">{stageLabels[job.stage] || job.stage}</td>
                      <td className="p-3">
                        <Badge className={`text-xs ${statusColors[job.status] || "bg-gray-100 text-gray-800"}`}>
                          {job.status === "done" ? "完成" : job.status === "running" ? "运行中" : job.status === "failed" ? "失败" : job.status === "queued" ? "排队中" : job.status}
                        </Badge>
                      </td>
                      <td className="p-3">
                        {job.status === "running" && (
                          <Button variant="ghost" size="sm" className="text-destructive text-xs h-7">取消</Button>
                        )}
                        {job.status === "failed" && (
                          <Button variant="ghost" size="sm" className="text-primary text-xs h-7">重试</Button>
                        )}
                        {job.status === "done" && (
                          <Button variant="ghost" size="sm" className="text-xs h-7 gap-1">
                            <FolderOpen className="w-3 h-3" /> 打开目录
                          </Button>
                        )}
                        {job.status === "queued" && (
                          <Button variant="ghost" size="sm" className="text-destructive text-xs h-7">取消</Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          {/* 任务阶段说明 */}
          <Card className="shadow-card">
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm mb-3">任务阶段</h3>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                {["排队等待", "读取源素材", "剪切/重编码", "写入交付目录", "素材预处理", "生成封面", "写入清单"].map((stage, i) => (
                  <span key={i} className="flex items-center gap-2">
                    <span className="whitespace-nowrap">{stage}</span>
                    {i < 6 && <span className="text-border">→</span>}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
