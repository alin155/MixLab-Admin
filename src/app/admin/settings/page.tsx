"use client";

import { useState } from "react";
import { Eye, EyeOff, Plus, Trash2, Check, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

interface SourceFolder {
  id: string;
  name: string;
  path: string;
  enabled: boolean;
}

export default function AdminSettings() {
  const [showKey, setShowKey] = useState(false);
  const [asrProvider, setAsrProvider] = useState("dashscope");
  const [audioMode, setAudioMode] = useState("mp3_16k_mono_64k");
  const [testResult, setTestResult] = useState<string | null>(null);
  const [folders, setFolders] = useState<SourceFolder[]>([
    { id: "sf-001", name: "默认素材目录", path: "/volume1/MixLab/PublicLibrary/source-videos", enabled: true },
    { id: "sf-002", name: "外部课程录像", path: "/volume1/Courses/2026-Spring", enabled: true },
  ]);
  const [showAddFolder, setShowAddFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [newFolderPath, setNewFolderPath] = useState("");

  const [autoScan, setAutoScan] = useState(false);
  const [autoQueue, setAutoQueue] = useState(false);
  const [autoPublish, setAutoPublish] = useState(true);
  const [concurrency, setConcurrency] = useState("1");
  const [pollInterval, setPollInterval] = useState("60");

  const handleTestConnection = () => {
    setTestResult("success");
  };

  const handleAddFolder = () => {
    if (newFolderName && newFolderPath) {
      setFolders([
        ...folders,
        {
          id: `sf-${String(folders.length + 1).padStart(3, "0")}`,
          name: newFolderName,
          path: newFolderPath,
          enabled: true,
        },
      ]);
      setNewFolderName("");
      setNewFolderPath("");
      setShowAddFolder(false);
    }
  };

  const handleDeleteFolder = (id: string) => {
    setFolders(folders.filter((f) => f.id !== id));
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold">系统设置</h1>

      {/* ASR 配置 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base font-semibold">ASR 语音识别</CardTitle>
            <Badge className="bg-success/10 text-success text-xs">已配置</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm text-muted-foreground block mb-1.5">
              ASR 服务商
            </label>
            <Select value={asrProvider} onValueChange={setAsrProvider}>
              <SelectTrigger className="bg-muted border-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dashscope">DashScope</SelectItem>
                <SelectItem value="bailian">阿里云百炼</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm text-muted-foreground block mb-1.5">
              API Key
            </label>
            <div className="relative">
              <Input
                type={showKey ? "text" : "password"}
                defaultValue="sk-a1b2c3d4e5f6g7h8i9j0"
                className="bg-muted border-none pr-10"
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
                onClick={() => setShowKey(!showKey)}
              >
                {showKey ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
          <div>
            <label className="text-sm text-muted-foreground block mb-1.5">
              音频模式
            </label>
            <Select value={audioMode} onValueChange={setAudioMode}>
              <SelectTrigger className="bg-muted border-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mp3_16k_mono_64k">mp3_16k_mono_64k</SelectItem>
                <SelectItem value="wav_16k_mono">wav_16k_mono</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleTestConnection}>
              测试连接
            </Button>
            <Button size="sm" className="gap-1.5">
              <Save className="w-3.5 h-3.5" />
              保存配置
            </Button>
          </div>
          {testResult === "success" && (
            <p className="text-sm text-success">
              连接成功 - DashScope ASR 服务可用
            </p>
          )}
        </CardContent>
      </Card>

      {/* 素材来源配置 */}
      <Card className="shadow-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">素材来源目录</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-20">ID</TableHead>
                <TableHead>名称</TableHead>
                <TableHead>路径</TableHead>
                <TableHead className="w-16">启用</TableHead>
                <TableHead className="w-24 text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {folders.map((f) => (
                <TableRow key={f.id}>
                  <TableCell className="font-mono text-xs">{f.id}</TableCell>
                  <TableCell className="font-medium text-sm">{f.name}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {f.path}
                  </TableCell>
                  <TableCell>
                    {f.enabled ? (
                      <Check className="w-4 h-4 text-success" />
                    ) : (
                      <span className="text-muted-foreground text-xs">关</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" className="text-xs h-7">
                        编辑
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs h-7 text-destructive"
                        onClick={() => handleDeleteFolder(f.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {showAddFolder ? (
            <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
              <Input
                placeholder="名称"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                className="bg-muted border-none h-8 text-sm"
              />
              <Input
                placeholder="路径"
                value={newFolderPath}
                onChange={(e) => setNewFolderPath(e.target.value)}
                className="bg-muted border-none h-8 text-sm flex-1"
              />
              <Button size="sm" onClick={handleAddFolder}>
                确认
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddFolder(false)}
              >
                取消
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5"
              onClick={() => setShowAddFolder(true)}
            >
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
            <div>
              <label className="text-sm text-muted-foreground block mb-1.5">
                预处理并发数
              </label>
              <Input
                type="number"
                value={concurrency}
                onChange={(e) => setConcurrency(e.target.value)}
                className="bg-muted border-none w-24"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground block mb-1.5">
                Worker 轮询间隔（秒）
              </label>
              <Input
                type="number"
                value={pollInterval}
                onChange={(e) => setPollInterval(e.target.value)}
                className="bg-muted border-none w-24"
              />
            </div>
          </div>
          <div className="space-y-3">
            {[
              { label: "自动扫描", value: autoScan, setter: setAutoScan },
              { label: "自动入队", value: autoQueue, setter: setAutoQueue },
              { label: "自动发布索引", value: autoPublish, setter: setAutoPublish },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-sm">{item.label}</span>
                <button
                  onClick={() => item.setter(!item.value)}
                  className={`w-10 h-5 rounded-full transition-colors relative ${
                    item.value ? "bg-primary" : "bg-muted"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-transform ${
                      item.value ? "translate-x-5" : "translate-x-0.5"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
          <Button size="sm" className="gap-1.5">
            <Save className="w-3.5 h-3.5" />
            保存策略
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
