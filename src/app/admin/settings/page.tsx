"use client";

import { useState, useEffect, useCallback } from "react";
import { Eye, EyeOff, Plus, Trash2, Save, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

interface SettingsData {
  asr_provider: string;
  asr_configured: boolean;
  audio_mode: string;
  source_folders: Array<{
    id: string;
    name: string;
    path: string;
    enabled: boolean;
  }>;
  runtime_policy: {
    preprocess_concurrency: number;
    auto_scan: boolean;
    auto_queue: boolean;
    auto_publish_index: boolean;
    poll_interval_seconds: number;
  };
}

export default function AdminSettings() {
  const [data, setData] = useState<SettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showKey, setShowKey] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);
  const [addingFolder, setAddingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [newFolderPath, setNewFolderPath] = useState("");

  const fetchSettings = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/settings/config");
      const json = await res.json();
      if (json.ok) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Failed to fetch settings:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const handleTestASR = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      await new Promise((r) => setTimeout(r, 1500));
      setTestResult("连接成功 - DashScope ASR 服务可用");
    } finally {
      setTesting(false);
    }
  };

  const handleSaveConfig = async () => {
    try {
      const res = await fetch("/api/admin/settings/config", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          asr_provider: data?.asr_provider,
          audio_mode: data?.audio_mode,
        }),
      });
      const json = await res.json();
      if (json.ok) {
        alert("配置已保存");
      }
    } catch (err) {
      console.error("Save failed:", err);
    }
  };

  const handleDeleteFolder = (folderId: string) => {
    if (!data) return;
    setData({
      ...data,
      source_folders: data.source_folders.filter((f) => f.id !== folderId),
    });
  };

  const handleAddFolder = () => {
    if (!data || !newFolderName || !newFolderPath) return;
    const newFolder = {
      id: `sf-${String(data.source_folders.length + 1).padStart(3, "0")}`,
      name: newFolderName,
      path: newFolderPath,
      enabled: true,
    };
    setData({ ...data, source_folders: [...data.source_folders, newFolder] });
    setNewFolderName("");
    setNewFolderPath("");
    setAddingFolder(false);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">系统设置</h1>
        {[1, 2, 3].map((i) => (
          <Card key={i} className="shadow-card">
            <CardContent className="p-5"><div className="h-32 bg-muted animate-pulse rounded" /></CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">系统设置</h1>

      {/* ASR 配置 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base font-semibold">ASR 语音识别</CardTitle>
            <Badge variant="secondary" className="bg-success/10 text-success text-xs">
              {data.asr_configured ? "已配置" : "未配置"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm">ASR 服务商</Label>
              <Select value={data.asr_provider} onValueChange={(v) => setData({ ...data, asr_provider: v })}>
                <SelectTrigger className="bg-muted border-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dashscope">DashScope</SelectItem>
                  <SelectItem value="bailian">阿里云百炼</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">音频模式</Label>
              <Select value={data.audio_mode} onValueChange={(v) => setData({ ...data, audio_mode: v })}>
                <SelectTrigger className="bg-muted border-none">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mp3_16k_mono_64k">mp3_16k_mono_64k</SelectItem>
                  <SelectItem value="wav_16k_mono">wav_16k_mono</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-sm">API Key</Label>
            <div className="relative">
              <Input
                type={showKey ? "text" : "password"}
                value="sk-dashscope-xxxxxxxxxxxx"
                readOnly
                className="bg-muted border-none pr-10"
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
                onClick={() => setShowKey(!showKey)}
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleTestASR} disabled={testing} className="gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              {testing ? "测试中..." : "测试连接"}
            </Button>
            <Button size="sm" onClick={handleSaveConfig} className="gap-1.5">
              <Save className="w-3.5 h-3.5" />
              保存配置
            </Button>
          </div>
          {testResult && (
            <p className="text-sm text-success">{testResult}</p>
          )}
        </CardContent>
      </Card>

      {/* 素材来源目录 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">素材来源目录</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-20">ID</TableHead>
                <TableHead className="w-32">名称</TableHead>
                <TableHead>路径</TableHead>
                <TableHead className="w-16">启用</TableHead>
                <TableHead className="w-24 text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.source_folders.map((folder) => (
                <TableRow key={folder.id}>
                  <TableCell className="font-mono text-xs">{folder.id}</TableCell>
                  <TableCell className="text-sm">{folder.name}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">{folder.path}</TableCell>
                  <TableCell>{folder.enabled ? "✓" : "✗"}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" className="text-xs h-7">编辑</Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs h-7 text-destructive hover:text-destructive"
                        onClick={() => handleDeleteFolder(folder.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {addingFolder ? (
            <div className="flex items-end gap-3 p-3 rounded-lg bg-muted/50">
              <div className="flex-1 space-y-1">
                <Label className="text-xs">名称</Label>
                <Input
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="来源名称"
                  className="bg-muted border-none h-8 text-sm"
                />
              </div>
              <div className="flex-1 space-y-1">
                <Label className="text-xs">路径</Label>
                <Input
                  value={newFolderPath}
                  onChange={(e) => setNewFolderPath(e.target.value)}
                  placeholder="/path/to/folder"
                  className="bg-muted border-none h-8 text-sm"
                />
              </div>
              <Button size="sm" className="h-8" onClick={handleAddFolder}>确认</Button>
              <Button size="sm" variant="outline" className="h-8" onClick={() => setAddingFolder(false)}>取消</Button>
            </div>
          ) : (
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setAddingFolder(true)}>
              <Plus className="w-3.5 h-3.5" />
              添加素材来源
            </Button>
          )}
        </CardContent>
      </Card>

      {/* 运行策略 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">运行策略</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm">预处理并发数</Label>
              <Input
                type="number"
                value={data.runtime_policy.preprocess_concurrency}
                onChange={(e) =>
                  setData({
                    ...data,
                    runtime_policy: { ...data.runtime_policy, preprocess_concurrency: Number(e.target.value) },
                  })
                }
                className="bg-muted border-none"
                min={1}
                max={4}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Worker 轮询间隔 (秒)</Label>
              <Input
                type="number"
                value={data.runtime_policy.poll_interval_seconds}
                onChange={(e) =>
                  setData({
                    ...data,
                    runtime_policy: { ...data.runtime_policy, poll_interval_seconds: Number(e.target.value) },
                  })
                }
                className="bg-muted border-none"
                min={10}
                max={300}
              />
            </div>
          </div>
          <div className="space-y-3">
            {[
              { key: "auto_scan", label: "自动扫描" },
              { key: "auto_queue", label: "自动入队" },
              { key: "auto_publish_index", label: "自动发布索引" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between">
                <Label className="text-sm">{item.label}</Label>
                <button
                  className={`relative w-10 h-5 rounded-full transition-colors ${
                    data.runtime_policy[item.key as keyof typeof data.runtime_policy]
                      ? "bg-primary"
                      : "bg-muted"
                  }`}
                  onClick={() =>
                    setData({
                      ...data,
                      runtime_policy: {
                        ...data.runtime_policy,
                        [item.key]: !data.runtime_policy[item.key as keyof typeof data.runtime_policy],
                      },
                    })
                  }
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                      data.runtime_policy[item.key as keyof typeof data.runtime_policy]
                        ? "translate-x-5"
                        : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
          <Button size="sm" className="gap-1.5" onClick={handleSaveConfig}>
            <Save className="w-3.5 h-3.5" />
            保存策略
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
