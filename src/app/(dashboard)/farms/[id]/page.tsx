"use client";

import { use } from "react";
import { FarmOverviewTab } from "@/components/farms/FarmOverviewTab";
import { useFarms } from "@/context/FarmsContext";

interface FarmOverviewPageProps {
  params: Promise<{ id: string }>;
}

export default function FarmOverviewPage({ params }: FarmOverviewPageProps) {
  const { id } = use(params);
  const { getFarm } = useFarms();
  const farm = getFarm(id);

  if (!farm) return null;

  return <FarmOverviewTab farm={farm} />;
}
