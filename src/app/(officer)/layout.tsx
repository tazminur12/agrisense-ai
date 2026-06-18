import { OfficerAuthGate } from "@/components/officer/OfficerAuthGate";
import { OfficerShell } from "@/components/officer/OfficerShell";

export default function OfficerRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <OfficerAuthGate>
      <OfficerShell>{children}</OfficerShell>
    </OfficerAuthGate>
  );
}
