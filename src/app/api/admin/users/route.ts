import { NextResponse } from "next/server";

const mockUsers = [
  { id: "CU-001", name: "张剪辑", password: "Zj@2026", registered_at: "2026-05-01", status: "approved", last_active: "10分钟前" },
  { id: "CU-002", name: "李视频", password: "Ls@2026", registered_at: "2026-05-03", status: "approved", last_active: "1小时前" },
  { id: "CU-003", name: "王导剪", password: "Wd@2026", registered_at: "2026-05-05", status: "approved", last_active: "3小时前" },
  { id: "CU-004", name: "赵制作", password: "Zz@2026", registered_at: "2026-05-08", status: "approved", last_active: "昨天" },
  { id: "CU-005", name: "陈后期", password: "Cq@2026", registered_at: "2026-05-10", status: "approved", last_active: "2天前" },
  { id: "CU-006", name: "周编辑", password: "Zb@2026", registered_at: "2026-06-01", status: "pending", last_active: "-" },
  { id: "CU-007", name: "吴剪映", password: "Wy@2026", registered_at: "2026-06-05", status: "pending", last_active: "-" },
  { id: "CU-008", name: "郑素材", password: "Zs@2026", registered_at: "2026-05-20", status: "disabled", last_active: "15天前" },
];

export async function GET() {
  return NextResponse.json({ ok: true, data: { items: mockUsers } });
}
