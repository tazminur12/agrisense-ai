"use client";

import { use } from "react";
import { FarmJournalTab } from "@/components/farms/journal/FarmJournalTab";
import { useFarms } from "@/context/FarmsContext";

interface FarmJournalPageProps {
  params: Promise<{ id: string }>;
}

export default function FarmJournalPage({ params }: FarmJournalPageProps) {
  const { id } = use(params);
  const { getFarm } = useFarms();
  const farm = getFarm(id);

  if (!farm) return null;

  return <FarmJournalTab farm={farm} />;
}
