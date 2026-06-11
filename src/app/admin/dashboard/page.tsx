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

const metrics = [
  {
    label: "素材总数",
    value: "1,247",
    unit: "个视频",
    icon: Video,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    label: "Ready 素材",
    value: "1,089",
    unit: "个",
    icon: CheckCircle,
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    label: "处理中",
    value: "23",
    unit: "个",
    icon: Loader,
    color: "text-warning",
    bg: "bg-warning/10",
  },
  {
    label: "失败",
    value: "15",
    unit: "个",
    icon: AlertCircle,
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
];

const activities = [
  {
    time: "14:30",
    desc: "发布索引 v000003，包含 12 条新素材",
    status: "success" as const,
  },
  {
    time: "14:15",
    desc: "预处理完成 V001247",
    status: "success" as const,
  },
  {
    time: "14:02",
    desc: "预处理失败 V001230 - ASR 调用超时",
    status: "error" as const,
  },
  {
    time: "13:45",
    desc: "扫描发现 3 个新视频",
    status: "success" as const,
  },
  {
    time: "13:30",
    desc: "预处理完成 V001245",
    status: "success" as const,
  },
];

const healthChecks = [
  { label: "素材库目录", ok: true },
  { label: "FFmpeg", ok: true },
  { label: "ASR Key", ok: true },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* 标题区 */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">仪表盘</h1>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">
            最近刷新: 2026-06-11 15:00
          </span>
          <Button variant="outline" size="sm" className="gap-1.5">
            <RefreshCw className="w-3.5 h-3.5" />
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
          <Progress value={87} className="h-2 mb-3" />
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              已处理 <span className="text-foreground font-medium">1,089</span> / 1,247
              ，队列中 <span className="text-foreground font-medium">23</span>
              ，失败 <span className="text-destructive font-medium">15</span>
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
                <p className="font-mono text-xs mt-0.5">
                  /volume1/MixLab/PublicLibrary
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">索引版本</p>
                <p className="font-medium mt-0.5">v000003</p>
              </div>
              <div>
                <p className="text-muted-foreground">Ready 素材</p>
                <p className="font-medium mt-0.5">1,089</p>
              </div>
              <div>
                <p className="text-muted-foreground">索引发布时间</p>
                <p className="mt-0.5">2026-06-11 14:30</p>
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
              {activities.map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="relative">
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 ${
                        a.status === "success" ? "bg-success" : "bg-destructive"
                      }`}
                    />
                    {i < activities.length - 1 && (
                      <div className="absolute top-3 left-1 w-0 h-4 border-l border-border" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{a.desc}</p>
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
                <CheckCircle className="w-4 h-4 text-success" />
                <span className="text-sm">{c.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
