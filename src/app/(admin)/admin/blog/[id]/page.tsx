import { AdminBlogDetailPage } from "@/components/admin/AdminBlogDetailPage";

interface RouteProps {
  params: Promise<{ id: string }>;
}

export default async function AdminBlogDetailRoute({ params }: RouteProps) {
  const { id } = await params;
  return <AdminBlogDetailPage blogId={id} />;
}
