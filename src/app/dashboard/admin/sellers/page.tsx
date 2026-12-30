"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { EmptyState, Spinner, badge, btnGhost, errMsg, useToast } from "@/components/ui";

export default function AdminSellers() {
  const [apps, setApps] = useState<any[] | null>(null); const [filter, setFilter] = useState("pending"); const { push } = useToast();
  const load = () => api<any[]>(`/seller-applications${filter ? "?status=" + filter : ""}`).then(setApps).catch(e => { setApps([]); push(errMsg(e), false); });
  useEffect(() => { load(); }, [filter]); // eslint-disable-line
  const review = async (id: string, status: string) => { try { await api(`/seller-applications/${id}/review`, { method: "PATCH", body: JSON.stringify({ status }) }); push(`Application ${status}`); load(); } catch (e) { push(errMsg(e), false); } };
  return <DashboardShell role="admin" title="Sellers & Applications">
    <div className="flex gap-2 mb-4 flex-wrap">{[["pending", "Pending"], ["approved", "Approved"], ["rejected", "Rejected"], ["", "All"]].map(([v, t]) => (
      <button key={t} onClick={() => setFilter(v)} className={`px-4 py-2 rounded-xl text-sm font-bold ${filter === v ? "bg-teal-700 text-white" : "bg-white border border-zinc-300"}`}>{t}</button>))}</div>
    {apps === null ? <Spinner /> : apps.length === 0 ? <EmptyState title="No applications in this filter" />
      : <div className="space-y-3">{apps.map(a => <div key={a.id} className="bg-white border border-zinc-200 rounded-2xl p-5">
          <div className="flex flex-wrap items-center gap-3 justify-between">
            <div><p className="font-black">{a.businessName}</p><p className="text-sm text-zinc-500">{a.user?.name} · {a.user?.email} · {a.user?.phone || ""}</p>
            <p className="text-sm text-zinc-600 mt-1">{a.businessDescription}</p>
            {a.nidOrDocument && <a href={a.nidOrDocument} target="_blank" rel="noreferrer" className="text-teal-700 font-bold text-sm">View NID/document ↗</a>}</div>
            <div className="flex items-center gap-2">{badge(a.status)}
              {a.status === "pending" && <><button onClick={() => review(a.id, "approved")} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-sm">Approve</button>
              <button onClick={() => review(a.id, "rejected")} className="bg-red-50 text-red-600 font-bold px-4 py-2 rounded-xl text-sm border border-red-200">Reject</button></>}</div>
          </div></div>)}</div>}
    <p className="text-xs text-zinc-400 mt-4">To suspend a seller, open <a href="/dashboard/admin/users" className="underline">Manage Users</a> and ban the account.</p>
  </DashboardShell>;
}
