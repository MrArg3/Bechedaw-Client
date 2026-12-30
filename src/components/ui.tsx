"use client";
import { createContext, useCallback, useContext, useState } from "react";

const ToastCtx = createContext<{ push: (m: string, ok?: boolean) => void }>({ push: () => {} });
export const useToast = () => useContext(ToastCtx);
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<{ id: number; msg: string; ok: boolean }[]>([]);
  const push = useCallback((m: string, ok = true) => {
    const id = Date.now() + Math.random(); setItems(t => [...t, { id, msg: m, ok }]);
    setTimeout(() => setItems(t => t.filter(x => x.id !== id)), 3800);
  }, []);
  return <ToastCtx.Provider value={{ push }}>{children}
    <div className="fixed bottom-4 right-4 z-[120] space-y-2">{items.map(t => (
      <div key={t.id} className={`px-4 py-3 rounded-xl shadow-lg text-sm text-white font-medium ${t.ok ? "bg-teal-700" : "bg-red-600"}`}>{t.msg}</div>))}
    </div></ToastCtx.Provider>;
}
export const errMsg = (e: any) => e?.message || "Something went wrong. Please try again.";
export function Skeleton({ className = "h-4 w-full" }: { className?: string }) { return <div className={`animate-pulse bg-zinc-200 rounded-lg ${className}`} />; }
export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return <div className="border-2 border-dashed border-zinc-200 rounded-2xl p-10 text-center">
    <div className="text-4xl mb-3">🛍️</div><h3 className="font-bold text-lg">{title}</h3>{hint && <p className="text-zinc-500 text-sm mt-1">{hint}</p>}</div>;
}
export function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return <div className="bg-white rounded-2xl border border-zinc-200 p-5 shadow-sm">
    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">{label}</p>
    <p className="text-2xl font-extrabold mt-1 text-zinc-900">{value}</p>{sub && <p className="text-xs text-zinc-500 mt-1">{sub}</p>}</div>;
}
export const badge = (s?: string) => {
  const map: Record<string, string> = { approved: "bg-emerald-100 text-emerald-800", active: "bg-emerald-100 text-emerald-800", paid: "bg-emerald-100 text-emerald-800", delivered: "bg-emerald-100 text-emerald-800", pending: "bg-amber-100 text-amber-800", unpaid: "bg-amber-100 text-amber-800", confirmed: "bg-sky-100 text-sky-800", shipped: "bg-violet-100 text-violet-800", rejected: "bg-red-100 text-red-800", failed: "bg-red-100 text-red-800", cancelled: "bg-zinc-200 text-zinc-700", refunded: "bg-orange-100 text-orange-800", sold: "bg-zinc-800 text-white" };
  return <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${map[s || ""] || "bg-zinc-100 text-zinc-700"}`}>{s}</span>;
};
export const btnPrimary = "inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-semibold px-5 py-2.5 rounded-xl transition disabled:opacity-60";
export const btnGhost = "inline-flex items-center justify-center gap-2 border border-zinc-300 hover:bg-zinc-50 font-semibold px-4 py-2 rounded-xl transition bg-white";
export const inputCls = "w-full border border-zinc-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 bg-white";
export const labelCls = "block text-sm font-semibold text-zinc-700 mb-1";
export function Spinner({ label = "Loading…" }: { label?: string }) {
  return <div className="flex items-center gap-3 py-10 justify-center text-zinc-500 text-sm"><span className="w-5 h-5 border-2 border-teal-700 border-t-transparent rounded-full animate-spin" />{label}</div>;
}
export function Confirm({ open, title, onCancel, onConfirm }: { open: boolean; title: string; onCancel: () => void; onConfirm: () => void }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-[110] bg-black/50 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
      <h3 className="font-bold text-lg">{title}</h3><p className="text-sm text-zinc-500 mt-1">This action cannot be undone.</p>
      <div className="flex gap-2 mt-5 justify-end"><button onClick={onCancel} className={btnGhost}>Cancel</button>
      <button onClick={onConfirm} className="bg-red-600 hover:bg-red-700 text-white font-semibold px-5 py-2.5 rounded-xl">Yes, delete</button></div>
    </div></div>;
}
