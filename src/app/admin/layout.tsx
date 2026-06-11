import { AdminHeader, AdminSidebar } from "@/components/admin/admin-layout";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AdminHeader />
      <div className="flex" style={{ height: "calc(100vh - 3.5rem)" }}>
        <AdminSidebar />
        <main className="flex-1 min-w-0 overflow-y-auto bg-background p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
