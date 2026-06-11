import { Clapperboard } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-4">
            <Clapperboard className="w-9 h-9 text-primary" />
          </div>
          <h1 className="text-3xl font-bold">MixLab</h1>
          <p className="text-muted-foreground mt-2">
            视频素材管理与剪辑系统
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* 管理端 */}
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-center">管理端</h2>
            <div className="space-y-2">
              {[
                { href: "/admin/dashboard", label: "仪表盘" },
                { href: "/admin/videos", label: "原视频管理" },
                { href: "/admin/preprocess", label: "预处理监控" },
                { href: "/admin/settings", label: "系统设置" },
                { href: "/admin/users", label: "剪辑师管理" },
                { href: "/admin/doctor", label: "系统诊断" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block p-3 rounded-lg bg-card shadow-card hover:shadow-float transition-shadow text-sm font-medium text-center"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* 剪辑端 */}
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-center">剪辑端</h2>
            <div className="space-y-2">
              {[
                { href: "/cutter/login", label: "登录" },
                { href: "/cutter/search", label: "搜索素材" },
                { href: "/cutter/detail", label: "视频详情与选段" },
                { href: "/cutter/clips", label: "本地素材与剪切任务" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block p-3 rounded-lg bg-card shadow-card hover:shadow-float transition-shadow text-sm font-medium text-center"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
