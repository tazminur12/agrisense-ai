import { AdminPromoCodeDetailPage } from "@/components/admin/AdminPromoCodeDetailPage";

interface AdminPromoCodeDetailRouteProps {
  params: Promise<{ id: string }>;
}

export default async function AdminPromoCodeDetailRoute({
  params,
}: AdminPromoCodeDetailRouteProps) {
  const { id } = await params;
  return <AdminPromoCodeDetailPage promoId={id} />;
}
