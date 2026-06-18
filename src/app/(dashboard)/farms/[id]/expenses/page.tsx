"use client";

import { use } from "react";
import { FarmExpensesTab } from "@/components/farms/FarmExpensesTab";
import { useFarms } from "@/context/FarmsContext";

interface FarmExpensesPageProps {
  params: Promise<{ id: string }>;
}

export default function FarmExpensesPage({ params }: FarmExpensesPageProps) {
  const { id } = use(params);
  const { getFarm } = useFarms();
  const farm = getFarm(id);

  if (!farm) return null;

  return <FarmExpensesTab farm={farm} />;
}
