import { Footer } from "@/components/layout/Footer";
import { PublicNavbar } from "@/components/layout/PublicNavbar";
import { PublicChatbot } from "@/components/public-chat/PublicChatbot";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-col">
      <PublicNavbar />
      <div className="flex flex-1 flex-col">{children}</div>
      <Footer />
      <PublicChatbot />
    </div>
  );
}
