"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Video,
  CheckCircle,
  Loader,
  AlertCircle,
  RefreshCw,
  Scan,
  Upload,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface DashboardData {
  total_videos: number;
  ready_count: number;
  processing_count: number;
  failed_count: number;
  queued_count: number;
  unprocessed_count: number;
  preprocess_progress: number;
  index_version: string;
  library_root: string;
  recent_activities: Array<{
    time: string;
    description: string;
    status: "success" | "error";
  }>;
  health_checks: {
    library_directory: boolean;
    ffmpeg: boolean;
    asr_key: boolean;
  };
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState("");

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/dashboard/metrics");
      const json = await res.json();
      if (json.ok) {
        setData(json.data);
        setLastRefresh(new Date().toLocaleString("zh-CN"));
      }
    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">仪表盘</h1>
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="shadow-card">
              <CardContent className="p-5">
                <div className="h-16 bg-muted animate-pulse rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (!data) return null;

  const metrics = [
    {
      label: "素材总数",
      value: data.total_videos.toLocaleString(),
      unit: "个视频",
      icon: Video,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Ready 素材",
      value: data.ready_count.toLocaleString(),
      unit: "个",
      icon: CheckCircle,
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      label: "处理中",
      value: data.processing_count.toLocaleString(),
      unit: "个",
      icon: Loader,
      color: "text-warning",
      bg: "bg-warning/10",
    },
    {
      label: "失败",
      value: data.failed_count.toLocaleString(),
      unit: "个",
      icon: AlertCircle,
      color: "text-destructive",
      bg: "bg-destructive/10",
    },
  ];

  const healthChecks = [
    { label: "素材库目录", ok: data.health_checks.library_directory },
    { label: "FFmpeg", ok: data.health_checks.ffmpeg },
    { label: "ASR Key", ok: data.health_checks.asr_key },
  ];

  return (
    <div className="space-y-6">
      {/* 标题区 */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">仪表盘</h1>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">
            最近刷新: {lastRefresh}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
            刷新
          </Button>
        </div>
      </div>

      {/* 状态指标卡片 */}
      <div className="grid grid-cols-4 gap-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <Card key={m.label} className="shadow-card">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{m.label}</p>
                    <p className="text-2xl font-bold mt-1">
                      {m.value}
                      <span className="text-sm font-normal text-muted-foreground ml-1">
                        {m.unit}
                      </span>
                    </p>
                  </div>
                  <div className={`w-10 h-10 rounded-lg ${m.bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${m.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 预处理进度 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">预处理进度</CardTitle>
        </CardHeader>
        <CardContent>
          <Progress value={data.preprocess_progress} className="h-2 mb-3" />
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              已处理 <span className="text-foreground font-medium">{data.ready_count.toLocaleString()}</span> / {data.total_videos.toLocaleString()}
              ，队列中 <span className="text-foreground font-medium">{data.processing_count}</span>
              ，失败 <span className="text-destructive font-medium">{data.failed_count}</span>
            </p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                批量入队未处理
              </Button>
              <Button variant="outline" size="sm">
                批量重试失败
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 素材库状态 + 最近活动 */}
      <div className="grid grid-cols-2 gap-4">
        {/* 素材库状态 */}
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">素材库状态</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-muted-foreground">素材库路径</p>
                <p className="font-mono text-xs mt-0.5">{data.library_root}</p>
              </div>
              <div>
                <p className="text-muted-foreground">索引版本</p>
                <p className="font-medium mt-0.5">{data.index_version}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Ready 素材</p>
                <p className="font-medium mt-0.5">{data.ready_count.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-muted-foreground">未处理</p>
                <p className="font-medium mt-0.5">{data.unprocessed_count.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="gap-1.5">
                <Scan className="w-3.5 h-3.5" />
                扫描素材库
              </Button>
              <Button size="sm" className="gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                发布索引
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 最近活动 */}
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">最近活动</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.recent_activities.map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="relative">
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 ${
                        a.status === "success" ? "bg-success" : "bg-destructive"
                      }`}
                    />
                    {i < data.recent_activities.length - 1 && (
                      <div className="absolute top-3 left-1 w-0 h-4 border-l border-border" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{a.description}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-muted-foreground">
                      {a.time}
                    </span>
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded ${
                        a.status === "success"
                          ? "bg-success/10 text-success"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {a.status === "success" ? "成功" : "失败"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 系统健康 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">系统健康</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-6">
            {healthChecks.map((c) => (
              <div key={c.label} className="flex items-center gap-2">
                {c.ok ? (
                  <CheckCircle className="w-4 h-4 text-success" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-destructive" />
                )}
                <span className="text-sm">{c.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
