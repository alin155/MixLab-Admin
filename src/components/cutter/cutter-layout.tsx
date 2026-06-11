"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clapperboard, Search, Film, Scissors } from "lucide-react";

const cutterNavItems = [
  { href: "/cutter/search", label: "搜索素材", icon: Search },
  { href: "/cutter/clips", label: "本地素材", icon: Film },
  { href: "/cutter/clips?tab=jobs", label: "剪切任务", icon: Scissors },
];

export function CutterHeader() {
  const pathname = usePathname();

  return (
    <header className="bg-card sticky top-0 z-40 h-14 flex items-center justify-between px-6 border-b border-border">
      <div className="flex items-center gap-6">
        <Link href="/cutter/search" className="flex items-center gap-2.5">
          <Clapperboard className="text-primary w-5 h-5" />
          <span className="font-bold text-base tracking-tight">MixLab</span>
          <span className="text-xs text-muted-foreground bg-primary/10 text-primary px-2 py-0.5 rounded-md ml-1">
            剪辑端
          </span>
        </Link>
        <nav className="flex items-center gap-1">
          {cutterNavItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href.includes("?tab=") &&
                pathname === "/cutter/clips" &&
                typeof window !== "undefined" &&
                window.location.search.includes("tab=jobs"));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center">
            初
          </div>
          <span className="text-sm font-medium">小初</span>
        </div>
        <Link
          href="/cutter/login"
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          退出
        </Link>
      </div>
    </header>
  );
}
