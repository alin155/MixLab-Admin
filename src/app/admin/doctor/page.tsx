"use client";

import { useState, useEffect, useCallback } from "react";
import { CheckCircle, AlertCircle, Terminal, HardDrive, Database, Play } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface DoctorData {
  run_at: string;
  library: {
    root_exists: boolean;
    source_videos_exists: boolean;
    mixlab_library_exists: boolean;
    current_json_exists: boolean;
    current_json_valid: boolean;
    ready_count: number;
    disk_space_gb: number;
    disk_space_warning: boolean;
  };
  environment: {
    ffmpeg: { available: boolean; path: string; version: string };
    ffprobe: { available: boolean; path: string; version: string };
    asr_key: { configured: boolean; provider: string };
    admin_api: { running: boolean; port: number };
    admin_worker: { running: boolean; pid: number };
  };
  index: {
    current_version: string;
    index_file_exists: boolean;
    sqlite_integrity: boolean;
    ready_in_index: number;
    ready_in_library: number;
    consistent: boolean;
  };
}

interface CheckItem {
  label: string;
  ok: boolean;
  detail?: string;
  warning?: boolean;
}

export default function AdminDoctor() {
  const [data, setData] = useState<DoctorData | null>(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);

  const fetchDoctor = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/doctor");
      const json = await res.json();
      if (json.ok) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Failed to fetch doctor:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDoctor();
  }, [fetchDoctor]);

  const handleRunDoctor = async () => {
    setRunning(true);
    try {
      await fetch("/api/admin/doctor", { method: "POST" });
      await fetchDoctor();
    } catch (err) {
      console.error("Run doctor failed:", err);
    } finally {
      setRunning(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">系统诊断</h1>
        {[1, 2, 3].map((i) => (
          <Card key={i} className="shadow-card">
            <CardContent className="p-5"><div className="h-24 bg-muted animate-pulse rounded" /></CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!data) return null;

  const libraryChecks: CheckItem[] = [
    { label: "根目录存在", ok: data.library.root_exists, detail: "/volume1/MixLab/PublicLibrary" },
    { label: "source-videos 目录存在", ok: data.library.source_videos_exists },
    { label: ".mixlab-library 目录存在", ok: data.library.mixlab_library_exists },
    { label: "current.json 存在且可解析", ok: data.library.current_json_exists && data.library.current_json_valid },
    { label: `Ready 素材数量: ${data.library.ready_count}`, ok: data.library.ready_count > 0 },
    { label: `磁盘空间: 仅剩 ${data.library.disk_space_gb}GB`, ok: !data.library.disk_space_warning, warning: data.library.disk_space_warning },
  ];

  const envChecks: CheckItem[] = [
    { label: `FFmpeg: ${data.environment.ffmpeg.path} ${data.environment.ffmpeg.version}`, ok: data.environment.ffmpeg.available },
    { label: `FFprobe: ${data.environment.ffprobe.path} ${data.environment.ffprobe.version}`, ok: data.environment.ffprobe.available },
    { label: `ASR Key: 已配置 (${data.environment.asr_key.provider})`, ok: data.environment.asr_key.configured },
    { label: `admin-api: 运行中 (端口 ${data.environment.admin_api.port})`, ok: data.environment.admin_api.running },
    { label: `admin-worker: 运行中 (PID ${data.environment.admin_worker.pid})`, ok: data.environment.admin_worker.running },
  ];

  const indexChecks: CheckItem[] = [
    { label: `当前索引版本: ${data.index.current_version}`, ok: true },
    { label: "索引文件存在且可读", ok: data.index.index_file_exists },
    { label: "索引 SQLite 完整性校验通过", ok: data.index.sqlite_integrity },
    { label: "ready 素材均包含在索引中", ok: data.index.consistent },
    { label: `索引与素材数量: 索引 ${data.index.ready_in_index} 条，ready 素材 ${data.index.ready_in_library} 条 (${data.index.consistent ? "一致" : "不一致"})`, ok: data.index.consistent },
  ];

  const renderCheckItem = (item: CheckItem) => (
    <div key={item.label} className="flex items-center gap-2 py-1.5">
      {item.ok ? (
        <CheckCircle className="w-4 h-4 text-success shrink-0" />
      ) : item.warning ? (
        <AlertCircle className="w-4 h-4 text-warning shrink-0" />
      ) : (
        <AlertCircle className="w-4 h-4 text-destructive shrink-0" />
      )}
      <span className="text-sm">{item.label}</span>
      {item.detail && <span className="text-xs text-muted-foreground ml-1">({item.detail})</span>}
    </div>
  );

  const renderSummary = (checks: CheckItem[]) => {
    const passed = checks.filter((c) => c.ok).length;
    const hasWarning = checks.some((c) => c.warning);
    return (
      <div className="pt-2 border-t border-border mt-2">
        <Badge variant="secondary" className={`text-xs ${hasWarning ? "bg-warning/10 text-warning" : passed === checks.length ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>
          {passed}/{checks.length} 通过{hasWarning ? "，有警告" : ""}
        </Badge>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* 标题区 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">系统诊断</h1>
          <span className="text-xs text-muted-foreground">
            上次运行: {data.run_at}
          </span>
        </div>
        <Button size="sm" className="gap-1.5" onClick={handleRunDoctor} disabled={running}>
          <Play className={`w-3.5 h-3.5 ${running ? "animate-spin" : ""}`} />
          {running ? "运行中..." : "运行诊断"}
        </Button>
      </div>

      {/* 素材库检查 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <HardDrive className="w-4 h-4" />
            素材库检查
          </CardTitle>
        </CardHeader>
        <CardContent>
          {libraryChecks.map(renderCheckItem)}
          {renderSummary(libraryChecks)}
        </CardContent>
      </Card>

      {/* 运行环境 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Terminal className="w-4 h-4" />
            运行环境
          </CardTitle>
        </CardHeader>
        <CardContent>
          {envChecks.map(renderCheckItem)}
          {renderSummary(envChecks)}
        </CardContent>
      </Card>

      {/* 索引健康 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-base font-semibold">
              <Database className="w-4 h-4" />
              索引健康
            </CardTitle>
            <Button variant="outline" size="sm" className="text-xs h-7">
              重建索引
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {indexChecks.map(renderCheckItem)}
          {renderSummary(indexChecks)}
        </CardContent>
      </Card>
    </div>
  );
}
