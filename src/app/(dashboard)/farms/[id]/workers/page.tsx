"use client";

import { use } from "react";
import { FarmWorkersTab } from "@/components/farms/FarmWorkersTab";
import { useFarms } from "@/context/FarmsContext";

interface FarmWorkersPageProps {
  params: Promise<{ id: string }>;
}

export default function FarmWorkersPage({ params }: FarmWorkersPageProps) {
  const { id } = use(params);
  const { getFarm } = useFarms();
  const farm = getFarm(id);

  if (!farm) return null;

  return <FarmWorkersTab farm={farm} />;
}
