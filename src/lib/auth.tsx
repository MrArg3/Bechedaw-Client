"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, cachedUser, clearSession, setSession } from "./api";

export type User = { id: string; _id?: string; name: string; email: string; role: "admin" | "user" | "seller"; sellerStatus?: string; profileImage?: string; phone?: string; address?: string; businessName?: string; businessDescription?: string; wishlist?: string[]; isBanned?: boolean };
type Ctx = { user: User | null; loading: boolean; login: (e: string, p: string) => Promise<User>; register: (b: Record<string, unknown>) => Promise<User>; logout: () => void; refresh: () => Promise<void> };
const AuthCtx = createContext<Ctx>({ user: null, loading: true, login: async () => { throw new Error("x"); }, register: async () => { throw new Error("x"); }, logout: () => {}, refresh: async () => {} });
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(async () => {
    try {
      const d = await api<{ user: User }>("/auth/me");
      setUser(d.user); localStorage.setItem("bechedaw_user", JSON.stringify(d.user));
    } catch (e: any) {
      if (e?.status === 401) { clearSession(); setUser(null); }
      // network/5xx: keep cached user, never log out on transient errors
    } finally { setLoading(false); }
  }, []);
  useEffect(() => { const c = cachedUser(); if (c) setUser(c); refresh(); }, [refresh]);
  const login = async (email: string, password: string) => {
    const d = await api<{ token: string; user: User }>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    setSession(d.token, d.user); setUser(d.user); return d.user;
  };
  const register = async (b: Record<string, unknown>) => {
    const d = await api<{ token: string; user: User }>("/auth/register", { method: "POST", body: JSON.stringify(b) });
    setSession(d.token, d.user); setUser(d.user); return d.user;
  };
  const logout = () => { clearSession(); setUser(null); };
  return <AuthCtx.Provider value={{ user, loading, login, register, logout, refresh }}>{children}</AuthCtx.Provider>;
}
export const dashboardPath = (u: User | null) => u?.role === "admin" ? "/dashboard/admin" : u?.role === "seller" ? "/dashboard/seller" : "/dashboard/user";
