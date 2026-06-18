"use client";

import { use } from "react";
import { FarmInventoryTab } from "@/components/farms/FarmInventoryTab";
import { useFarms } from "@/context/FarmsContext";

interface FarmInventoryPageProps {
  params: Promise<{ id: string }>;
}

export default function FarmInventoryPage({ params }: FarmInventoryPageProps) {
  const { id } = use(params);
  const { getFarm } = useFarms();
  const farm = getFarm(id);

  if (!farm) return null;

  return <FarmInventoryTab farm={farm} />;
}
