import { AdminTicketDetailPage } from "@/components/admin/AdminTicketDetailPage";

interface AdminTicketDetailRouteProps {
  params: Promise<{ id: string }>;
}

export default async function AdminTicketDetailRoute({
  params,
}: AdminTicketDetailRouteProps) {
  const { id } = await params;
  return <AdminTicketDetailPage ticketId={id} />;
}
