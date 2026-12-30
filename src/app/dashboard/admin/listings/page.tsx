"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, fmtBDT } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { FALLBACK_IMG } from "@/components/ListingCard";
import { Confirm, Spinner, badge, btnGhost, errMsg, inputCls, useToast } from "@/components/ui";

export default function AdminListings() {
  const [items, setItems] = useState<any[] | null>(null); const [search, setSearch] = useState(""); const [status, setStatus] = useState("pending"); const { push } = useToast(); const [delId, setDelId] = useState("");
  const load = () => { const qs = new URLSearchParams({ limit: "50" }); if (search) qs.set("search", search); if (status) qs.set("status", status);
    api<any[]>(`/listings/admin/all?${qs}`).then(setItems).catch(e => { setItems([]); push(errMsg(e), false); }); };
  useEffect(() => { load(); }, []); // eslint-disable-line
  const act = async (id: string, action: string, msg: string) => { try { await api(`/listings/${id}/${action}`, { method: "PATCH" }); push(msg); load(); } catch (e) { push(errMsg(e), false); } };
  const del = async () => { try { await api(`/listings/${delId}`, { method: "DELETE" }); push("Listing removed"); setDelId(""); load(); } catch (e) { push(errMsg(e), false); } };
  return <DashboardShell role="admin" title="Manage Listings">
    <form onSubmit={e => { e.preventDefault(); load(); }} className="flex flex-wrap gap-2 mb-4">
      <input className={inputCls + " max-w-xs"} placeholder="Search listings…" value={search} onChange={e => setSearch(e.target.value)} />
      <select className={inputCls + " max-w-[180px]"} value={status} onChange={e => setStatus(e.target.value)}>{["", "pending", "approved", "rejected", "sold"].map(s => <option key={s} value={s}>{s || "All statuses"}</option>)}</select>
      <button className="bg-teal-700 text-white font-bold px-4 rounded-xl">Filter</button></form>
    {items === null ? <Spinner /> : items.length === 0 ? <p className="text-zinc-500 text-sm">No listings match.</p>
      : <div className="space-y-3">{items.map(l => <div key={l.id} className="bg-white border border-zinc-200 rounded-2xl p-4 flex flex-wrap items-center gap-4">
          <img src={l.images?.[0] || FALLBACK_IMG} alt="" className="w-20 h-16 rounded-xl object-cover" />
          <div className="flex-1 min-w-[200px]"><Link href={`/listings/${l.id}`} className="font-bold hover:text-teal-700">{l.title}</Link>
            <p className="text-sm text-zinc-500">{fmtBDT(l.price)} · {l.seller?.name} · {l.location} · 👁 {l.views || 0} {l.isFeatured && "· ★ Featured"}</p></div>
          {badge(l.status)}
          <div className="flex gap-2 flex-wrap">
            {l.status === "pending" && <><button onClick={() => act(l.id, "approve", "Listing approved")} className="bg-emerald-600 text-white font-bold px-3 py-2 rounded-lg text-xs">Approve</button>
            <button onClick={() => act(l.id, "reject", "Listing rejected")} className="bg-red-50 text-red-600 border border-red-200 font-bold px-3 py-2 rounded-lg text-xs">Reject</button></>}
            <button onClick={() => act(l.id, "feature", l.isFeatured ? "Unfeatured" : "Featured")} className={`${btnGhost} !py-2 !px-3 text-xs`}>{l.isFeatured ? "Unfeature" : "Feature"}</button>
            <button onClick={() => setDelId(l.id)} className="bg-red-50 text-red-600 font-bold px-3 py-2 rounded-lg text-xs">Remove</button></div>
        </div>)}</div>}
    <Confirm open={!!delId} title="Remove this listing?" onCancel={() => setDelId("")} onConfirm={del} />
  </DashboardShell>;
}
