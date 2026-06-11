"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Gauge,
  Video,
  Cpu,
  Settings,
  Users,
  Stethoscope,
  Scissors,
  Clapperboard,
} from "lucide-react";

const adminNavItems = [
  { href: "/admin/dashboard", label: "仪表盘", icon: Gauge },
  { href: "/admin/videos", label: "原视频管理", icon: Video },
  { href: "/admin/preprocess", label: "预处理监控", icon: Cpu },
  { href: "/admin/settings", label: "系统设置", icon: Settings },
  { href: "/admin/users", label: "剪辑师管理", icon: Users },
  { href: "/admin/doctor", label: "系统诊断", icon: Stethoscope },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-52 shrink-0 bg-card border-r border-border overflow-y-auto">
      <div className="p-3 space-y-0.5">
        {adminNavItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </div>
      <div className="border-t border-border mx-3 my-2" />
      <div className="p-3 space-y-0.5">
        <Link
          href="/cutter/search"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground font-medium text-sm transition-colors"
        >
          <Scissors className="w-4 h-4" />
          切换到剪辑端
        </Link>
      </div>
    </aside>
  );
}

export function AdminHeader() {
  return (
    <header className="bg-card sticky top-0 z-40 h-14 flex items-center justify-between px-6 border-b border-border">
      <div className="flex items-center gap-2.5">
        <Clapperboard className="text-primary w-5 h-5" />
        <span className="font-bold text-base tracking-tight">MixLab</span>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-md ml-1">
          管理端
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">
          素材库: NAS-Production
        </span>
        <div className="w-px h-5 bg-border" />
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center">
            管
          </div>
          <span className="text-sm font-medium">管理员</span>
        </div>
      </div>
    </header>
  );
}
