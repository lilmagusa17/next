"use client";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useAuthToken, useAuthStore } from "@/store/authStore";
import Loading from "@/components/ui/Loading";

export default function ProtectedLayout({
  children,
}: {
  children: ReactNode;
}) {
  const token = useAuthToken();
  const [hydrated, setHydrated] = useState(
    () => useAuthStore.persist.hasHydrated?.() ?? false
  );

  useEffect(() => {
    if (useAuthStore.persist.hasHydrated?.()) {
      return;
    }
    const unsub = useAuthStore.persist.onFinishHydration?.(() => {
      setHydrated(true);
    });
    return () => {
      unsub?.();
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (!token) {
      window.location.href = "/login";
    }
  }, [token, hydrated]);

  if (!hydrated || !token) {
    return <Loading label="Verificando sesion..." />;
  }

  return <>{children}</>;
}
