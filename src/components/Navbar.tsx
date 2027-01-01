"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuth, dashboardPath } from "@/lib/auth";
import { api } from "@/lib/api";

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false); const [drop, setDrop] = useState(false); const [q, setQ] = useState(""); const [notif, setNotif] = useState(0);
  const router = useRouter(); const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { const f = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setDrop(false); }; document.addEventListener("mousedown", f); return () => document.removeEventListener("mousedown", f); }, []);
  useEffect(() => { if (user) api<any[]>("/notifications").then(n => setNotif(n.filter(x => !x.isRead).length)).catch(() => {}); }, [user]);
  const links = [["Home", "/"], ["Browse Listings", "/listings"], ["Categories", "/categories"], ["About Us", "/about"], ["Contact", "/contact"]] as const;
  const search = (e: React.FormEvent) => { e.preventDefault(); router.push(`/listings?search=${encodeURIComponent(q)}`); setOpen(false); };
  return <header className="sticky top-0 z-[100] bg-white/95 backdrop-blur border-b border-zinc-200">
    <div className="max-w-7xl mx-auto px-4 flex h-16 items-center gap-4">
      <Link href="/" className="flex items-center gap-2 shrink-0">
        <Image src="/logo.png" alt="Bechedaw logo" width={36} height={36} className="w-9 h-9 rounded-xl object-cover" priority />
        <span className="leading-tight"><span className="font-black text-teal-800 text-lg block">Bechedaw<span className="text-amber-500">.com</span></span><span className="text-[10px] text-zinc-400 -mt-1 block">Community Buy &amp; Sell</span></span></Link>
      <nav className="hidden lg:flex gap-5 text-sm font-medium text-zinc-700 ml-2">{links.map(([t, h]) => <Link key={h} href={h} className="hover:text-teal-700">{t}</Link>)}</nav>
      <form onSubmit={search} className="hidden md:flex flex-1 max-w-md ml-auto">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search products…" className="w-full border border-zinc-300 rounded-l-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600" />
        <button className="bg-teal-700 text-white px-4 rounded-r-xl text-sm font-semibold">Search</button></form>
      <div className="ml-auto md:ml-0 flex items-center gap-2">
        {!loading && (!user ? <>
          <Link href="/login" className="hidden sm:inline text-sm font-semibold px-3 py-2">Login</Link>
          <Link href="/register" className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold px-4 py-2 rounded-xl">Register</Link>
        </> : <div className="relative" ref={ref}>
          <button onClick={() => setDrop(!drop)} className="flex items-center gap-2">
            {user.profileImage ? <img src={user.profileImage} alt="" className="w-9 h-9 rounded-full object-cover" /> : <span className="w-9 h-9 rounded-full bg-teal-100 text-teal-800 grid place-items-center font-bold">{user.name?.[0]}</span>}
            <span className="hidden sm:block text-left leading-tight"><span className="block text-sm font-bold">{user.name}</span><span className="block text-[11px] text-zinc-400 capitalize">{user.role}{user.role === "seller" ? ` · ${user.sellerStatus}` : ""}</span></span>
            {notif > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full grid place-items-center font-bold">{notif}</span>}
          </button>
          {drop && <div className="absolute right-0 mt-2 w-56 bg-white border border-zinc-200 rounded-2xl shadow-xl p-2 text-sm z-50">
            <Link href={dashboardPath(user)} onClick={() => setDrop(false)} className="block px-3 py-2 rounded-lg hover:bg-teal-50 font-semibold">My Dashboard</Link>
            {user.role === "seller" && <Link href="/dashboard/seller/listings" onClick={() => setDrop(false)} className="block px-3 py-2 rounded-lg hover:bg-teal-50">My Listings</Link>}
            <Link href={user.role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders"} onClick={() => setDrop(false)} className="block px-3 py-2 rounded-lg hover:bg-teal-50">My Orders</Link>
            <Link href={user.role === "admin" ? "/dashboard/admin" : user.role === "seller" ? "/dashboard/seller/profile" : "/dashboard/user/profile"} onClick={() => setDrop(false)} className="block px-3 py-2 rounded-lg hover:bg-teal-50">Profile Settings</Link>
            <button onClick={() => { setDrop(false); logout(); router.push("/"); }} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-red-50 text-red-600 font-semibold">Logout</button>
          </div>}
        </div>)}
        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-2xl leading-none" aria-label="Menu">{open ? "✕" : "☰"}</button>
      </div>
    </div>
    {open && <div className="lg:hidden border-t border-zinc-200 px-4 py-3 space-y-1 bg-white">
      <form onSubmit={search} className="flex mb-2"><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search products…" className="flex-1 border border-zinc-300 rounded-l-xl px-3 py-2 text-sm" /><button className="bg-teal-700 text-white px-4 rounded-r-xl text-sm font-semibold">Go</button></form>
      {links.map(([t, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="block py-2 font-medium">{t}</Link>)}
      {user && <Link href={dashboardPath(user)} onClick={() => setOpen(false)} className="block py-2 font-semibold text-teal-700">Dashboard</Link>}
    </div>}
  </header>;
}
