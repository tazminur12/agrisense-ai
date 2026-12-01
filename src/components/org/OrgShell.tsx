"use client";

import { OrgNavbar } from "@/components/org/OrgNavbar";
import { OrgSidebar } from "@/components/org/OrgSidebar";

export function OrgShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-krishi-rice dark:bg-krishi-dark-bg">
      <div className="hidden md:block">
        <OrgSidebar className="fixed inset-y-0 left-0 z-30" />
      </div>
      <div className="flex min-h-screen flex-1 flex-col md:pl-64">
        <OrgNavbar />
        <main className="flex-1 p-4 md:p-6">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
