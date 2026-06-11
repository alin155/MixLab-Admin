"use client";

import { useState, FormEvent } from "react";
import { Clapperboard, User, Monitor, Folder, HardDrive, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function CutterLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [device, setDevice] = useState("DESKTOP-ZJ01");
  const [libraryPath, setLibraryPath] = useState("\\\\192.168.1.27\\MixLab\\PublicLibrary");
  const [workspacePath, setWorkspacePath] = useState("C:\\Users\\剪辑师\\Videos\\MixLabLocal");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "info"; text: string } | null>(null);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch("/api/cutter/auth/request-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, device, library_path: libraryPath, workspace_path: workspacePath }),
      });
      const json = await res.json();

      if (json.data?.trusted) {
        setMessage({ type: "success", text: "本机已自动认证，正在跳转..." });
        setTimeout(() => router.push("/cutter/search"), 1500);
      } else {
        setMessage({ type: "info", text: "登录申请已提交，等待管理员审核" });
      }
    } catch {
      setMessage({ type: "info", text: "登录申请已提交，等待管理员审核" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-card">
        <CardContent className="p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <Clapperboard className="w-10 h-10 text-primary mx-auto mb-3" />
            <h1 className="text-2xl font-bold text-foreground">MixLab</h1>
            <p className="text-sm text-muted-foreground mt-1">剪辑端</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="请输入用户名"
                className="bg-muted border-none rounded-lg pl-10 h-11"
                required
              />
            </div>
            <div className="relative">
              <Monitor className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={device}
                onChange={(e) => setDevice(e.target.value)}
                placeholder="请输入设备名称"
                className="bg-muted border-none rounded-lg pl-10 h-11"
              />
            </div>
            <div className="relative">
              <Folder className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={libraryPath}
                onChange={(e) => setLibraryPath(e.target.value)}
                placeholder="请输入公共素材库路径"
                className="bg-muted border-none rounded-lg pl-10 h-11"
              />
            </div>
            <div className="relative">
              <HardDrive className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={workspacePath}
                onChange={(e) => setWorkspacePath(e.target.value)}
                placeholder="请选择本地工作区路径"
                className="bg-muted border-none rounded-lg pl-10 h-11"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-11 rounded-lg gap-2"
              disabled={loading || !username.trim()}
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              登录
            </Button>
          </form>

          {/* Message */}
          {message && (
            <p className={`text-sm mt-4 text-center ${message.type === "success" ? "text-success" : "text-primary"}`}>
              {message.text}
            </p>
          )}

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              首次登录？<span className="text-primary cursor-pointer">联系管理员获取权限</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
