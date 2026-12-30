"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, fmtBDT } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { FALLBACK_IMG } from "@/components/ListingCard";
import { Confirm, EmptyState, Spinner, badge, btnPrimary, errMsg, useToast } from "@/components/ui";

export default function MyListings() {
  const [items, setItems] = useState<any[] | null>(null); const { push } = useToast(); const [delId, setDelId] = useState("");
  const load = () => api<any[]>("/listings/mine").then(setItems).catch(e => { setItems([]); push(errMsg(e), false); });
  useEffect(() => { load(); }, []); // eslint-disable-line
  const del = async () => { try { await api(`/listings/${delId}`, { method: "DELETE" }); push("Listing removed"); setDelId(""); load(); } catch (e) { push(errMsg(e), false); } };
  return <DashboardShell role="seller" title="My Listings">
    <div className="flex justify-end mb-4"><Link href="/dashboard/seller/listings/create" className={btnPrimary}>+ New Listing</Link></div>
    {items === null ? <Spinner /> : items.length === 0 ? <EmptyState title="No listings yet" hint="Create your first listing — it goes live after admin approval." />
      : <div className="space-y-3">{items.map(l => <div key={l.id} className="bg-white border border-zinc-200 rounded-2xl p-4 flex flex-wrap items-center gap-4">
          <img src={l.images?.[0] || FALLBACK_IMG} alt="" className="w-20 h-16 rounded-xl object-cover" />
          <div className="flex-1 min-w-[180px]"><p className="font-bold">{l.title}</p><p className="text-sm text-zinc-500">{fmtBDT(l.price)} · {l.category?.name} · 👁 {l.views || 0}</p></div>
          {badge(l.status)}
          <div className="flex gap-2">
            <Link href={`/listings/${l.id}`} className="text-sm font-semibold border border-zinc-300 px-3 py-2 rounded-lg">View</Link>
            <Link href={`/dashboard/seller/listings/${l.id}/edit`} className="text-sm font-semibold bg-teal-700 text-white px-3 py-2 rounded-lg">Edit</Link>
            <button onClick={() => setDelId(l.id)} className="text-sm font-semibold bg-red-50 text-red-600 px-3 py-2 rounded-lg">Delete</button></div>
        </div>)}</div>}
    <Confirm open={!!delId} title="Delete this listing?" onCancel={() => setDelId("")} onConfirm={del} />
  </DashboardShell>;
}
