import { AdminListingDetailPage } from "@/components/admin/AdminListingDetailPage";

interface AdminListingDetailRouteProps {
  params: Promise<{ id: string }>;
}

export default async function AdminListingDetailRoute({
  params,
}: AdminListingDetailRouteProps) {
  const { id } = await params;
  return <AdminListingDetailPage listingId={id} />;
}
