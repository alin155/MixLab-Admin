"use client";

import { useState, useEffect, useCallback } from "react";
import { UserCheck, UserX, Clock } from "lucide-react";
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

interface CutterUser {
  id: string;
  name: string;
  device: string;
  registered_at: string;
  status: "approved" | "pending" | "disabled";
  last_active: string;
}

const statusConfig: Record<string, { label: string; color: string }> = {
  approved: { label: "已通过", color: "bg-success/10 text-success" },
  pending: { label: "待审核", color: "bg-warning/10 text-warning" },
  disabled: { label: "已禁用", color: "bg-destructive/10 text-destructive" },
};

export default function AdminUsers() {
  const [users, setUsers] = useState<CutterUser[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/users");
      const json = await res.json();
      if (json.ok) {
        setUsers(json.data.items);
      }
    } catch (err) {
      console.error("Failed to fetch users:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleAction = async (userId: string, action: "approve" | "disable") => {
    try {
      const res = await fetch(`/api/admin/users/${userId}/${action}`, { method: "POST" });
      const json = await res.json();
      if (json.ok) {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === userId
              ? { ...u, status: action === "approve" ? "approved" : "disabled" as CutterUser["status"] }
              : u
          )
        );
      }
    } catch (err) {
      console.error("Action failed:", err);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">剪辑师管理</h1>
        <Card className="shadow-card">
          <CardContent className="p-6">
            <div className="space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-10 bg-muted animate-pulse rounded" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const activeCount = users.filter((u) => u.status === "approved").length;

  return (
    <div className="space-y-4">
      {/* 标题区 */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">剪辑师管理</h1>
        <span className="text-sm text-muted-foreground">
          已注册 {users.length} 人，活跃 {activeCount} 人
        </span>
      </div>

      {/* 用户列表 */}
      <Card className="shadow-card">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-20">用户ID</TableHead>
                <TableHead className="w-24">用户名</TableHead>
                <TableHead className="w-36">设备</TableHead>
                <TableHead className="w-28">注册时间</TableHead>
                <TableHead className="w-20">状态</TableHead>
                <TableHead className="w-24">最近活跃</TableHead>
                <TableHead className="w-32 text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => {
                const cfg = statusConfig[user.status];
                return (
                  <TableRow key={user.id}>
                    <TableCell className="font-mono text-xs">{user.id}</TableCell>
                    <TableCell className="text-sm font-medium">{user.name}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{user.device}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{user.registered_at}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={`text-xs ${cfg.color}`}>
                        {cfg.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{user.last_active}</TableCell>
                    <TableCell className="text-right">
                      {user.status === "pending" && (
                        <div className="flex gap-1 justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs h-7 text-success hover:text-success"
                            onClick={() => handleAction(user.id, "approve")}
                          >
                            <UserCheck className="w-3.5 h-3.5 mr-1" />
                            通过
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-xs h-7 text-destructive hover:text-destructive"
                            onClick={() => handleAction(user.id, "disable")}
                          >
                            <UserX className="w-3.5 h-3.5 mr-1" />
                            拒绝
                          </Button>
                        </div>
                      )}
                      {user.status === "approved" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs h-7 text-destructive hover:text-destructive"
                          onClick={() => handleAction(user.id, "disable")}
                        >
                          <UserX className="w-3.5 h-3.5 mr-1" />
                          禁用
                        </Button>
                      )}
                      {user.status === "disabled" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs h-7 text-success hover:text-success"
                          onClick={() => handleAction(user.id, "approve")}
                        >
                          <UserCheck className="w-3.5 h-3.5 mr-1" />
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
            <span className="text-sm text-muted-foreground">共 {users.length} 条记录</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
