"use client";

import { OfficerNavbar } from "@/components/officer/OfficerNavbar";
import { OfficerSidebar } from "@/components/officer/OfficerSidebar";

interface OfficerShellProps {
  children: React.ReactNode;
}

export function OfficerShell({ children }: OfficerShellProps) {
  return (
    <div className="flex min-h-screen bg-krishi-rice dark:bg-krishi-dark-bg">
      <div className="hidden md:block">
        <OfficerSidebar className="fixed inset-y-0 left-0 z-30" />
      </div>

      <div className="flex min-h-screen flex-1 flex-col md:pl-64">
        <OfficerNavbar />
        <main className="flex-1 p-4 md:p-6">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
