"use client";

import { useEffect, useState } from "react";
import { isBackendConfigured } from "@/lib/platform-demo";

export type AuthUserSummary = {
  id: string;
  email: string | null;
};

export function useAuthUser() {
  const [user, setUser] = useState<AuthUserSummary | null>(null);
  const [loading, setLoading] = useState(isBackendConfigured());

  useEffect(() => {
    if (!isBackendConfigured()) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function load() {
      try {
        const response = await fetch("/api/auth/profile", {
          credentials: "same-origin",
        });

        if (cancelled) return;

        if (!response.ok) {
          setUser(null);
          setLoading(false);
          return;
        }

        const data = (await response.json()) as {
          profile?: { id: string; email?: string | null } | null;
        };

        setUser(
          data.profile
            ? { id: data.profile.id, email: data.profile.email ?? null }
            : null
        );
      } catch {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, []);

  return { user, loading, isAuthenticated: Boolean(user) };
}
