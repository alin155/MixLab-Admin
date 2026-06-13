"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Eye,
  EyeOff,
  Check,
  Ban,
  Trash2,
  KeyRound,
  X,
} from "lucide-react";

interface User {
  id: string;
  name: string;
  password: string;
  registered_at: string;
  status: "approved" | "pending" | "disabled";
  last_active: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [editingPasswordId, setEditingPasswordId] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/users");
      const json = await res.json();
      if (json.ok) setUsers(json.data.items);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const togglePassword = (id: string) => {
    setVisiblePasswords((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleApprove = async (id: string) => {
    await fetch(`/api/admin/users/${id}/approve`, { method: "POST" });
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: "approved" } : u))
    );
  };

  const handleDisable = async (id: string) => {
    await fetch(`/api/admin/users/${id}/disable`, { method: "POST" });
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: "disabled" } : u))
    );
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/users/${id}/delete`, { method: "POST" });
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setConfirmDeleteId(null);
  };

  const handlePasswordChange = async (id: string) => {
    if (!newPassword || newPassword.length < 4) return;
    await fetch(`/api/admin/users/${id}/password`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: newPassword }),
    });
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, password: newPassword } : u))
    );
    setEditingPasswordId(null);
    setNewPassword("");
    setVisiblePasswords((prev) => ({ ...prev, [id]: true }));
  };

  const startEditPassword = (id: string) => {
    setEditingPasswordId(id);
    setNewPassword("");
  };

  const cancelEditPassword = () => {
    setEditingPasswordId(null);
    setNewPassword("");
  };

  const statusBadge = (status: string) => {
    const map: Record<string, { label: string; className: string }> = {
      approved: {
        label: "已通过",
        className: "bg-emerald-50 text-emerald-700 border border-emerald-200",
      },
      pending: {
        label: "待审核",
        className: "bg-amber-50 text-amber-700 border border-amber-200",
      },
      disabled: {
        label: "已禁用",
        className: "bg-red-50 text-red-700 border border-red-200",
      },
    };
    const s = map[status] || { label: status, className: "bg-gray-50 text-gray-700" };
    return (
      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${s.className}`}>
        {s.label}
      </span>
    );
  };

  const activeCount = users.filter((u) => u.status === "approved").length;

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-muted-foreground">加载中...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 标题区 */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">剪辑师管理</h1>
        <span className="text-sm text-muted-foreground">
          已注册 {users.length} 人，活跃 {activeCount} 人
        </span>
      </div>

      {/* 用户列表 */}
      <div className="rounded-xl bg-card p-0 shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  用户ID
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  用户名
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  密码
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  注册时间
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  状态
                </th>
                <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  最近活跃
                </th>
                <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((user) => (
                <tr key={user.id} className="transition-colors hover:bg-muted/30">
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-foreground">
                    {user.id}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-foreground">
                    {user.name}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    {editingPasswordId === user.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="输入新密码"
                          className="w-28 rounded-md border border-border bg-surface-container px-2 py-1 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handlePasswordChange(user.id);
                            if (e.key === "Escape") cancelEditPassword();
                          }}
                        />
                        <button
                          onClick={() => handlePasswordChange(user.id)}
                          className="rounded p-1 text-primary hover:bg-primary/10"
                          title="确认"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          onClick={cancelEditPassword}
                          className="rounded p-1 text-muted-foreground hover:bg-muted"
                          title="取消"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-muted-foreground">
                          {visiblePasswords[user.id] ? user.password : "••••••"}
                        </span>
                        <button
                          onClick={() => togglePassword(user.id)}
                          className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                          title={visiblePasswords[user.id] ? "隐藏密码" : "显示密码"}
                        >
                          {visiblePasswords[user.id] ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => startEditPassword(user.id)}
                          className="rounded p-1 text-muted-foreground hover:bg-muted hover:text-primary"
                          title="修改密码"
                        >
                          <KeyRound className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-muted-foreground">
                    {user.registered_at}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    {statusBadge(user.status)}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-muted-foreground">
                    {user.last_active}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <div className="flex items-center justify-end gap-2">
                      {user.status === "pending" && (
                        <>
                          <button
                            onClick={() => handleApprove(user.id)}
                            className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100"
                          >
                            <Check className="h-3 w-3" />
                            通过
                          </button>
                          <button
                            onClick={() => handleDisable(user.id)}
                            className="inline-flex items-center gap-1 rounded-md bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
                          >
                            <Ban className="h-3 w-3" />
                            拒绝
                          </button>
                        </>
                      )}
                      {user.status === "approved" && (
                        <button
                          onClick={() => handleDisable(user.id)}
                          className="inline-flex items-center gap-1 rounded-md bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100"
                        >
                          <Ban className="h-3 w-3" />
                          禁用
                        </button>
                      )}
                      {user.status === "disabled" && (
                        <button
                          onClick={() => handleApprove(user.id)}
                          className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100"
                        >
                          <Check className="h-3 w-3" />
                          启用
                        </button>
                      )}
                      {/* 删除按钮 */}
                      {confirmDeleteId === user.id ? (
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-red-600">确认?</span>
                          <button
                            onClick={() => handleDelete(user.id)}
                            className="rounded bg-red-600 px-2 py-1 text-xs font-medium text-white hover:bg-red-700"
                          >
                            删除
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="rounded bg-muted px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-muted/80"
                          >
                            取消
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmDeleteId(user.id)}
                          className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3 w-3" />
                          删除
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-border px-6 py-3">
          <span className="text-sm text-muted-foreground">共 {users.length} 条记录</span>
        </div>
      </div>
    </div>
  );
}
