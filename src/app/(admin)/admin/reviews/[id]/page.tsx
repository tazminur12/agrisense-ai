import { AdminReviewDetailPage } from "@/components/admin/AdminReviewDetailPage";

interface RouteProps {
  params: Promise<{ id: string }>;
}

export default async function AdminReviewDetailRoute({ params }: RouteProps) {
  const { id } = await params;
  return <AdminReviewDetailPage reviewId={id} />;
}
