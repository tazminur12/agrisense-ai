import { Suspense } from "react";
import { AdminUsersPage } from "@/components/admin/AdminUsersPage";

export default function AdminUsersRoute() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-10 w-48 animate-pulse rounded-lg bg-krishi-mist dark:bg-krishi-dark-border" />
          <div className="h-64 animate-pulse rounded-2xl bg-krishi-mist dark:bg-krishi-dark-border" />
        </div>
      }
    >
      <AdminUsersPage />
    </Suspense>
  );
}
