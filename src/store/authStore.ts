"use client";
import { useMemo } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/lib/types";
import { login as loginService } from "@/services/authService";

interface AuthState {
  user: User | null;
  token?: string;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  reset: () => void;
  setUser: (u: User | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: undefined,
      async login(email, password) {
        const { token, user } = await loginService(email, password);
        set({ token, user });
      },
      logout() {
        set({ token: undefined, user: null });
      },
      reset() {
        set({ token: undefined, user: null });
      },
      setUser(u) {
        set({ user: u });
      },
    }),
    {
      name: "auth-storage",
      partialize: (s) => ({ token: s.token, user: s.user }),
    }
  )
);

export const useAuthToken = () => useAuthStore((s) => s.token);
export const useAuthUser = () => useAuthStore((s) => s.user);
export const useAuthActions = () => {
  const login = useAuthStore((s) => s.login);
  const logout = useAuthStore((s) => s.logout);
  const reset = useAuthStore((s) => s.reset);

  return useMemo(() => ({ login, logout, reset }), [login, logout, reset]);
};
