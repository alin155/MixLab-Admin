"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type UserStatus = "approved" | "pending" | "disabled";

interface CutterUser {
  id: string;
  name: string;
  device: string;
  registeredAt: string;
  status: UserStatus;
  lastActive: string;
}

const statusConfig: Record<UserStatus, { label: string; color: string }> = {
  approved: { label: "已通过", color: "bg-success/10 text-success" },
  pending: { label: "待审核", color: "bg-warning/10 text-warning" },
  disabled: { label: "已禁用", color: "bg-destructive/10 text-destructive" },
};

const mockUsers: CutterUser[] = [
  { id: "CU-001", name: "张剪辑", device: "DESKTOP-ZJ01", registeredAt: "2026-05-01", status: "approved", lastActive: "10分钟前" },
  { id: "CU-002", name: "李视频", device: "DESKTOP-LS02", registeredAt: "2026-05-03", status: "approved", lastActive: "1小时前" },
  { id: "CU-003", name: "王导剪", device: "DESKTOP-WD03", registeredAt: "2026-05-05", status: "approved", lastActive: "3小时前" },
  { id: "CU-004", name: "赵制作", device: "DESKTOP-ZZ04", registeredAt: "2026-05-08", status: "approved", lastActive: "昨天" },
  { id: "CU-005", name: "陈后期", device: "DESKTOP-CQ05", registeredAt: "2026-05-10", status: "approved", lastActive: "2天前" },
  { id: "CU-006", name: "周编辑", device: "DESKTOP-ZB06", registeredAt: "2026-06-01", status: "pending", lastActive: "-" },
  { id: "CU-007", name: "吴剪映", device: "DESKTOP-WY07", registeredAt: "2026-06-05", status: "pending", lastActive: "-" },
  { id: "CU-008", name: "郑素材", device: "DESKTOP-ZS08", registeredAt: "2026-05-20", status: "disabled", lastActive: "15天前" },
];

export default function AdminUsers() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">剪辑师管理</h1>
        <span className="text-sm text-muted-foreground">
          已注册 <span className="font-medium text-foreground">8</span> 人，活跃{" "}
          <span className="font-medium text-foreground">5</span> 人
        </span>
      </div>

      <Card className="shadow-card">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-20">用户ID</TableHead>
                <TableHead>用户名</TableHead>
                <TableHead>设备</TableHead>
                <TableHead className="w-28">注册时间</TableHead>
                <TableHead className="w-20">状态</TableHead>
                <TableHead className="w-24">最近活跃</TableHead>
                <TableHead className="w-32 text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockUsers.map((u) => {
                const cfg = statusConfig[u.status];
                return (
                  <TableRow key={u.id}>
                    <TableCell className="font-mono text-xs">{u.id}</TableCell>
                    <TableCell className="font-medium text-sm">{u.name}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {u.device}
                    </TableCell>
                    <TableCell className="text-sm">{u.registeredAt}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={`text-xs ${cfg.color}`}>
                        {cfg.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {u.lastActive}
                    </TableCell>
                    <TableCell className="text-right">
                      {u.status === "pending" ? (
                        <div className="flex justify-end gap-1">
                          <Button size="sm" className="text-xs h-7">
                            通过
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-xs h-7 text-destructive"
                          >
                            拒绝
                          </Button>
                        </div>
                      ) : u.status === "approved" ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs h-7 text-destructive"
                        >
                          禁用
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" className="text-xs h-7">
                          启用
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
          <div className="px-4 py-3 border-t border-border">
            <span className="text-sm text-muted-foreground">共 8 条记录</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
