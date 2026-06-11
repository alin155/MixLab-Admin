import {
  CheckCircle,
  XCircle,
  AlertCircle,
  HardDrive,
  Terminal,
  Database,
  Play,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface CheckItem {
  label: string;
  detail: string;
  ok: boolean;
  warning?: boolean;
}

const libraryChecks: CheckItem[] = [
  { label: "根目录存在", detail: "/volume1/MixLab/PublicLibrary", ok: true },
  { label: "source-videos 目录存在", detail: "", ok: true },
  { label: ".mixlab-library 目录存在", detail: "", ok: true },
  { label: "current.json 存在且可解析", detail: "", ok: true },
  { label: "ready 素材数量", detail: "1,089 (正常)", ok: true },
  { label: "磁盘空间", detail: "仅剩 15GB (低于 50GB 警告线)", ok: false, warning: true },
];

const envChecks: CheckItem[] = [
  { label: "FFmpeg", detail: "/usr/local/bin/ffmpeg v6.0", ok: true },
  { label: "FFprobe", detail: "/usr/local/bin/ffprobe v6.0", ok: true },
  { label: "ASR Key", detail: "已配置 (DashScope)", ok: true },
  { label: "admin-api", detail: "运行中 (端口 3889)", ok: true },
  { label: "admin-worker", detail: "运行中 (PID 12345)", ok: true },
];

const indexChecks: CheckItem[] = [
  { label: "当前索引版本", detail: "v000003", ok: true },
  { label: "索引文件存在且可读", detail: "", ok: true },
  { label: "索引 SQLite 完整性校验通过", detail: "", ok: true },
  { label: "ready 素材均包含在索引中", detail: "", ok: true },
  { label: "索引与素材数量差异", detail: "索引 1,089 条，ready 素材 1,089 条 (一致)", ok: true },
];

function CheckRow({ item }: { item: CheckItem }) {
  return (
    <div className="flex items-center gap-3 py-2">
      {item.ok ? (
        <CheckCircle className="w-4 h-4 text-success shrink-0" />
      ) : item.warning ? (
        <AlertCircle className="w-4 h-4 text-warning shrink-0" />
      ) : (
        <XCircle className="w-4 h-4 text-destructive shrink-0" />
      )}
      <span className="text-sm flex-1">{item.label}</span>
      {item.detail && (
        <span className={`text-xs ${item.ok ? "text-muted-foreground" : item.warning ? "text-warning" : "text-destructive"}`}>
          {item.detail}
        </span>
      )}
    </div>
  );
}

function CheckCard({
  title,
  icon: Icon,
  items,
  action,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  items: CheckItem[];
  action?: React.ReactNode;
}) {
  const passCount = items.filter((i) => i.ok).length;
  const allOk = passCount === items.length;

  return (
    <Card className="shadow-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon className="w-4 h-4 text-muted-foreground" />
            <CardTitle className="text-base font-semibold">{title}</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              className={`text-xs ${
                allOk
                  ? "bg-success/10 text-success"
                  : "bg-warning/10 text-warning"
              }`}
            >
              {passCount}/{items.length} 通过
            </Badge>
            {action}
          </div>
        </div>
      </CardHeader>
      <CardContent className="divide-y divide-border">
        {items.map((item, i) => (
          <CheckRow key={i} item={item} />
        ))}
      </CardContent>
    </Card>
  );
}

export default function AdminDoctor() {
  return (
    <div className="space-y-4 max-w-3xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">系统诊断</h1>
          <span className="text-sm text-muted-foreground">
            上次运行: 2026-06-11 15:00
          </span>
        </div>
        <Button size="sm" className="gap-1.5">
          <Play className="w-3.5 h-3.5" />
          运行诊断
        </Button>
      </div>

      <CheckCard
        title="素材库检查"
        icon={HardDrive}
        items={libraryChecks}
      />

      <CheckCard
        title="运行环境"
        icon={Terminal}
        items={envChecks}
      />

      <CheckCard
        title="索引健康"
        icon={Database}
        items={indexChecks}
        action={
          <Button variant="outline" size="sm" className="text-xs h-7">
            重建索引
          </Button>
        }
      />
    </div>
  );
}
