/** ISO date string or human-readable return time from env (feature-flag maintenance page). */
export function getMaintenanceReturnTime(): string | null {
  const value = process.env.NEXT_PUBLIC_MAINTENANCE_RETURN_AT?.trim();
  return value || null;
}
