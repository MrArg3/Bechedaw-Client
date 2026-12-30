"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth, type User } from "@/lib/auth";
import { api } from "@/lib/api";
import { Spinner } from "./ui";

const LINKS: Record<string, [string, string][] > = {
  user: [["Overview", "/dashboard/user"], ["My Orders", "/dashboard/user/orders"], ["Wishlist", "/dashboard/user/wishlist"], ["My Reviews", "/dashboard/user/reviews"], ["Become a Seller", "/dashboard/user/become-seller"], ["Profile", "/dashboard/user/profile"]],
  seller: [["Overview", "/dashboard/seller"], ["My Listings", "/dashboard/seller/listings"], ["Create Listing", "/dashboard/seller/listings/create"], ["My Sales", "/dashboard/seller/sales"], ["My Purchases", "/dashboard/seller/purchases"], ["Profile", "/dashboard/seller/profile"]],
  admin: [["Overview", "/dashboard/admin"], ["Users", "/dashboard/admin/users"], ["Sellers & Applications", "/dashboard/admin/sellers"], ["Listings", "/dashboard/admin/listings"], ["Categories", "/dashboard/admin/categories"], ["Orders", "/dashboard/admin/orders"], ["Transactions", "/dashboard/admin/transactions"], ["Reviews", "/dashboard/admin/reviews"]],
};
export function useGuard(role: "admin" | "user" | "seller") {
  const { user, loading } = useAuth(); const router = useRouter();
  useEffect(() => {
    if (loading) return;
    if (!user) { router.replace("/login?next=" + encodeURIComponent(location.pathname)); return; }
    if (role === "admin" && user.role !== "admin") router.replace("/unauthorized");
    if (role === "seller" && user.role !== "seller" && user.role !== "admin") router.replace("/unauthorized");
    if (role === "user" && user.role === "admin") router.replace("/dashboard/admin");
  }, [user, loading, role, router]);
  return { user, loading };
}
export default function DashboardShell({ role, title, children }: { role: keyof typeof LINKS | undefined; title: string; children: React.ReactNode }) {
  const { user, loading } = useGuard((role || "user") as any); const path = usePathname();
  const effectiveRole = (role || (user?.role === "admin" ? "admin" : user?.role === "seller" ? "seller" : "user")) as keyof typeof LINKS;
  const [notifs, setNotifs] = useState<any[]>([]); const [showN, setShowN] = useState(false);
  useEffect(() => { if (user) api<any[]>("/notifications").then(setNotifs).catch(() => {}); }, [user]);
  if (loading || !user) return <Spinner label="Loading your session…" />;
  const unread = notifs.filter(n => !n.isRead).length;
  return <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 items-start">
    <aside className="w-full lg:w-64 shrink-0 bg-white border border-zinc-200 rounded-3xl p-4 lg:sticky lg:top-24">
      <div className="flex items-center gap-3 px-2 pb-4 border-b border-zinc-100">
        {user.profileImage ? <img src={user.profileImage} alt="" className="w-11 h-11 rounded-full object-cover" /> : <span className="w-11 h-11 rounded-full bg-teal-100 text-teal-800 grid place-items-center font-black">{user.name?.[0]}</span>}
        <div className="leading-tight min-w-0"><p className="font-bold truncate">{user.name}</p><p className="text-xs text-zinc-400 capitalize">{user.role}{user.role === "seller" ? ` · ${user.sellerStatus}` : ""}</p></div>
        <div className="relative ml-auto">
          <button onClick={() => setShowN(!showN)} className="relative p-2 text-xl" aria-label="Notifications">🔔{unread > 0 && <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-4.5 h-4.5 min-w-[18px] min-h-[18px] rounded-full grid place-items-center font-bold">{unread}</span>}</button>
          {showN && <div className="absolute right-0 mt-1 w-80 max-w-[85vw] bg-white border border-zinc-200 rounded-2xl shadow-xl z-50 p-2 max-h-80 overflow-y-auto">
            {notifs.length === 0 ? <p className="text-sm text-zinc-500 p-3">No notifications yet.</p> : notifs.slice(0, 15).map(n => <div key={n.id || n._id} className={`p-2.5 rounded-lg text-sm ${n.isRead ? "" : "bg-teal-50"}`}><p className="font-bold">{n.title}</p><p className="text-zinc-600">{n.message}</p><p className="text-[11px] text-zinc-400">{new Date(n.createdAt).toLocaleString()}</p></div>)}
            <button onClick={async () => { await api("/notifications/read-all", { method: "PATCH" }).catch(() => {}); setNotifs(s => s.map(n => ({ ...n, isRead: true }))); }} className="w-full text-center text-teal-700 font-bold text-sm py-2">Mark all read</button>
          </div>}
        </div>
      </div>
      <nav className="mt-3 flex lg:flex-col gap-1 overflow-x-auto pb-1">
        {LINKS[effectiveRole].map(([t, h]) => <Link key={h} href={h} className={`whitespace-nowrap px-3 py-2.5 rounded-xl text-sm font-semibold ${path === h || (h !== "/dashboard/" + effectiveRole && path.startsWith(h)) ? "bg-teal-700 text-white" : "hover:bg-teal-50 text-zinc-700"}`}>{t}</Link>)}
      </nav>
    </aside>
    <section className="flex-1 min-w-0 w-full">
      <h1 className="text-2xl sm:text-3xl font-black mb-5">{title}</h1>{children}
    </section>
  </div>;
}
export const roleHome = (u: User) => u.role === "admin" ? "/dashboard/admin" : u.role === "seller" ? "/dashboard/seller" : "/dashboard/user";
