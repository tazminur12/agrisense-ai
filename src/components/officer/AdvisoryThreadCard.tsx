"use client";

import { AdvisoryThreadCard as SharedCard } from "@/components/advisory/AdvisoryThreadCard";
import type { AdvisoryThread } from "@/components/officer/officer-data";

interface AdvisoryThreadCardProps {
  thread: AdvisoryThread;
  selected: boolean;
  onSelect: () => void;
}

/** Officer inbox card — viewer fixed to officer. */
export function AdvisoryThreadCard(props: AdvisoryThreadCardProps) {
  return <SharedCard {...props} viewer="officer" />;
}
