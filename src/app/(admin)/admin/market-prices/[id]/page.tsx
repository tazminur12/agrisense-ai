import { AdminMarketPriceDetailPage } from "@/components/admin/AdminMarketPriceDetailPage";

interface RouteProps {
  params: Promise<{ id: string }>;
}

export default async function AdminMarketPriceDetailRoute({ params }: RouteProps) {
  const { id } = await params;
  return <AdminMarketPriceDetailPage priceId={id} />;
}
