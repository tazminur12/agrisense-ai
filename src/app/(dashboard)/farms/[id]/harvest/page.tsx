"use client";

import { use } from "react";
import { FarmHarvestTab } from "@/components/farms/FarmHarvestTab";
import { useFarms } from "@/context/FarmsContext";

interface FarmHarvestPageProps {
  params: Promise<{ id: string }>;
}

export default function FarmHarvestPage({ params }: FarmHarvestPageProps) {
  const { id } = use(params);
  const { getFarm } = useFarms();
  const farm = getFarm(id);

  if (!farm) return null;

  return <FarmHarvestTab farm={farm} />;
}
