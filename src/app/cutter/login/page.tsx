"use client";

import { useState } from "react";
import { Clapperboard, User, Monitor, Folder, HardDrive } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function CutterLogin() {
  const [username, setUsername] = useState("");
  const [device, setDevice] = useState("DESKTOP-ZJ01");
  const [libraryPath, setLibraryPath] = useState(
    "\\\\192.168.1.27\\MixLab\\PublicLibrary"
  );
  const [workspacePath, setWorkspacePath] = useState(
    "C:\\Users\\剪辑师\\Videos\\MixLabLocal"
  );
  const [status, setStatus] = useState<
    "idle" | "loading" | "trusted" | "pending"
  >("idle");

  const handleLogin = () => {
    if (!username.trim()) return;
    setStatus("loading");
    setTimeout(() => {
      if (device === "DESKTOP-ZJ01") {
        setStatus("trusted");
      } else {
        setStatus("pending");
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-card">
        <CardContent className="p-8">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
              <Clapperboard className="w-7 h-7 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">MixLab</h1>
            <p className="text-sm text-muted-foreground mt-1">剪辑端</p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="请输入用户名"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-muted border-none pl-9 h-11"
              />
            </div>
            <div className="relative">
              <Monitor className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="请输入设备名称"
                value={device}
                onChange={(e) => setDevice(e.target.value)}
                className="bg-muted border-none pl-9 h-11"
              />
            </div>
            <div className="relative">
              <Folder className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="请输入公共素材库路径"
                value={libraryPath}
                onChange={(e) => setLibraryPath(e.target.value)}
                className="bg-muted border-none pl-9 h-11"
              />
            </div>
            <div className="relative">
              <HardDrive className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="请选择本地工作区路径"
                value={workspacePath}
                onChange={(e) => setWorkspacePath(e.target.value)}
                className="bg-muted border-none pl-9 h-11"
              />
            </div>

            <Button
              className="w-full h-11"
              onClick={handleLogin}
              disabled={status === "loading"}
            >
              {status === "loading" ? "登录中..." : "登录"}
            </Button>
          </div>

          {/* Status */}
          {status === "trusted" && (
            <div className="mt-4 text-center">
              <p className="text-sm text-success">本机已自动认证</p>
              <p className="text-xs text-muted-foreground mt-1">
                即将跳转到搜索页面...
              </p>
              <Link href="/cutter/search" className="text-xs text-primary mt-1 inline-block">
                立即跳转
              </Link>
            </div>
          )}
          {status === "pending" && (
            <div className="mt-4 text-center">
              <p className="text-sm text-primary">
                登录申请已提交，等待管理员审核
              </p>
            </div>
          )}

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              首次登录？
              <span className="text-primary cursor-pointer">
                联系管理员获取权限
              </span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
