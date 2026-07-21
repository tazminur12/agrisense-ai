import { AdminFarmDetailPage } from "@/components/admin/AdminFarmDetailPage";

interface AdminFarmDetailRouteProps {
  params: Promise<{ id: string }>;
}

export default async function AdminFarmDetailRoute({
  params,
}: AdminFarmDetailRouteProps) {
  const { id } = await params;
  return <AdminFarmDetailPage farmId={id} />;
}
