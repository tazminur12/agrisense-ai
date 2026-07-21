"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/platform-demo";

export type AuthUserSummary = {
  id: string;
  email: string | null;
};

export function useAuthUser() {
  const [user, setUser] = useState<AuthUserSummary | null>(null);
  const [loading, setLoading] = useState(isSupabaseConfigured());

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    const supabase = createClient();
    let cancelled = false;

    async function load() {
      const {
        data: { user: sessionUser },
      } = await supabase.auth.getUser();

      if (cancelled) return;

      setUser(
        sessionUser
          ? { id: sessionUser.id, email: sessionUser.email ?? null }
          : null
      );
      setLoading(false);
    }

    void load();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(
        session?.user
          ? { id: session.user.id, email: session.user.email ?? null }
          : null
      );
      setLoading(false);
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);

  return { user, loading, isAuthenticated: Boolean(user) };
}
