import { OrgAuthGate } from "@/components/org/OrgAuthGate";
import { OrgShell } from "@/components/org/OrgShell";

export default function OrgRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <OrgAuthGate>
      <OrgShell>{children}</OrgShell>
    </OrgAuthGate>
  );
}
