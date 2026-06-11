import { NextRequest, NextResponse } from "next/server";

interface CutterUser {
  id: string;
  name: string;
  device: string;
  registered_at: string;
  status: "approved" | "pending" | "disabled";
  last_active: string;
}

const mockUsers: CutterUser[] = [
  { id: "CU-001", name: "张剪辑", device: "DESKTOP-ZJ01", registered_at: "2026-05-01", status: "approved", last_active: "10分钟前" },
  { id: "CU-002", name: "李视频", device: "DESKTOP-LS02", registered_at: "2026-05-03", status: "approved", last_active: "1小时前" },
  { id: "CU-003", name: "王导剪", device: "DESKTOP-WD03", registered_at: "2026-05-05", status: "approved", last_active: "3小时前" },
  { id: "CU-004", name: "赵制作", device: "DESKTOP-ZZ04", registered_at: "2026-05-08", status: "approved", last_active: "昨天" },
  { id: "CU-005", name: "陈后期", device: "DESKTOP-CQ05", registered_at: "2026-05-10", status: "approved", last_active: "2天前" },
  { id: "CU-006", name: "周编辑", device: "DESKTOP-ZB06", registered_at: "2026-06-01", status: "pending", last_active: "-" },
  { id: "CU-007", name: "吴剪映", device: "DESKTOP-WY07", registered_at: "2026-06-05", status: "pending", last_active: "-" },
  { id: "CU-008", name: "郑素材", device: "DESKTOP-ZS08", registered_at: "2026-05-20", status: "disabled", last_active: "15天前" },
];

// GET /api/admin/cutter-users
export async function GET() {
  return NextResponse.json({
    ok: true,
    data: {
      items: mockUsers,
      total: mockUsers.length,
    },
  });
}
