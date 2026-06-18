import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { NotificationsProvider } from "@/context/NotificationsContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NotificationsProvider>
    <div className="flex min-h-screen bg-krishi-rice dark:bg-krishi-dark-bg">
      <div className="hidden md:block">
        <Sidebar className="fixed inset-y-0 left-0 z-30" />
      </div>

      <div className="flex min-h-screen flex-1 flex-col md:pl-64">
        <Navbar />
        <main className="flex-1 p-4 md:p-6">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
    </NotificationsProvider>
  );
}
