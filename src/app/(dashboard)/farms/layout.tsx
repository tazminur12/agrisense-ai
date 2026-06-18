import { FarmsProvider } from "@/context/FarmsContext";

export default function FarmsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FarmsProvider>{children}</FarmsProvider>;
}
