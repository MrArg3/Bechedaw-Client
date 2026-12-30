"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { OrderTable } from "@/components/OrderViews";
import { Spinner, errMsg, inputCls, useToast } from "@/components/ui";
export default function AdminOrders() {
  const [orders, setOrders] = useState<any[] | null>(null); const [status, setStatus] = useState(""); const [pay, setPay] = useState(""); const { push } = useToast();
  const load = () => { const qs = new URLSearchParams({ limit: "50" }); if (status) qs.set("status", status); if (pay) qs.set("paymentStatus", pay);
    api<any[]>(`/orders/admin/all?${qs}`).then(setOrders).catch(e => { setOrders([]); push(errMsg(e), false); }); };
  useEffect(() => { load(); }, []); // eslint-disable-line
  return <DashboardShell role="admin" title="Manage Orders">
    <div className="flex flex-wrap gap-2 mb-4">
      <select className={inputCls + " max-w-[180px]"} value={status} onChange={e => setStatus(e.target.value)}><option value="">All order statuses</option>{["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"].map(s => <option key={s}>{s}</option>)}</select>
      <select className={inputCls + " max-w-[180px]"} value={pay} onChange={e => setPay(e.target.value)}><option value="">All payment statuses</option>{["unpaid", "paid", "failed", "refunded"].map(s => <option key={s}>{s}</option>)}</select>
      <button onClick={load} className="bg-teal-700 text-white font-bold px-4 rounded-xl">Filter</button></div>
    {orders === null ? <Spinner /> : <OrderTable orders={orders} detailBase="/dashboard/user/orders" />}
    <p className="text-xs text-zinc-400 mt-3">Open an order to handle refunds (delivered/confirmed → refunded, admin only).</p>
  </DashboardShell>;
}
