"use client";

import { AdminNavbar } from "@/components/admin/AdminNavbar";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

interface AdminShellProps {
  children: React.ReactNode;
}

export function AdminShell({ children }: AdminShellProps) {
  return (
    <div className="flex min-h-screen bg-krishi-rice dark:bg-krishi-dark-bg">
      <div className="hidden md:block">
        <AdminSidebar className="fixed inset-y-0 left-0 z-30" />
      </div>

      <div className="flex min-h-screen flex-1 flex-col md:pl-64">
        <AdminNavbar />
        <main className="flex-1 p-4 md:p-6">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
