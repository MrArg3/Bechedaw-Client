"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { Spinner, StatCard, errMsg, useToast } from "@/components/ui";

function Bars({ data, labelKey = "count" }: { data: any[]; labelKey?: string }) {
  const max = Math.max(1, ...data.map(d => d[labelKey === "count" ? "count" : "total"] || 0));
  return <div className="space-y-2">{data.slice(-6).map(d => { const v = d[labelKey === "count" ? "count" : "total"] || 0; return (
    <div key={d.month} className="flex items-center gap-3 text-xs"><span className="w-16 text-zinc-500 font-semibold">{d.month}</span>
      <div className="flex-1 bg-zinc-100 rounded-full h-3 overflow-hidden"><div className="bg-teal-600 h-full rounded-full" style={{ width: `${Math.round((v / max) * 100)}%` }} /></div><span className="font-bold w-16 text-right">{labelKey === "count" ? v : "৳" + Number(v).toLocaleString()}</span></div>); })}</div>;
}
export default function AdminOverview() {
  const [d, setD] = useState<any>(null); const { push } = useToast();
  useEffect(() => { api<any>("/dashboard/admin").then(setD).catch(e => push(errMsg(e), false)); }, []); // eslint-disable-line
  return <DashboardShell role="admin" title="Admin Dashboard">
    {!d ? <Spinner label="Crunching analytics (MongoDB aggregation)…" /> : <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total users" value={d.totalUsers} /><StatCard label="Total sellers" value={d.totalSellers} />
        <StatCard label="Pending sellers" value={d.pendingSellers} sub="Applications awaiting review" /><StatCard label="Total listings" value={d.totalListings} />
        <StatCard label="Total orders" value={d.totalOrders} /><StatCard label="Total revenue" value={"৳" + Number(d.totalRevenue).toLocaleString()} sub="Paid orders only" />
        <StatCard label="Listing statuses" value={d.listingStatusDistribution.map((s: any) => `${s.status}: ${s.count}`).join(" · ") || "—"} /></div>
      <div className="grid lg:grid-cols-2 gap-5 mt-6">
        <div className="bg-white border border-zinc-200 rounded-3xl p-6"><h3 className="font-bold mb-4">Monthly orders</h3><Bars data={d.monthlyOrders} /></div>
        <div className="bg-white border border-zinc-200 rounded-3xl p-6"><h3 className="font-bold mb-4">Monthly listings</h3><Bars data={d.monthlyListings} /></div>
        <div className="bg-white border border-zinc-200 rounded-3xl p-6"><h3 className="font-bold mb-4">Monthly revenue</h3><Bars data={d.monthlyRevenue} labelKey="total" /></div>
        <div className="bg-white border border-zinc-200 rounded-3xl p-6"><h3 className="font-bold mb-4">Popular categories</h3>
          {d.popularCategories.length === 0 ? <p className="text-sm text-zinc-500">No live listings yet.</p> : d.popularCategories.map((c: any) => (
            <div key={c.name} className="flex justify-between py-2 border-b border-zinc-50 text-sm"><span className="font-semibold">{c.name}</span><span className="font-bold text-teal-700">{c.count} listings</span></div>))}</div>
      </div>
    </>}
  </DashboardShell>;
}
