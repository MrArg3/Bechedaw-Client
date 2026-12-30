"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { OrderTable } from "@/components/OrderViews";
import { EmptyState, Spinner, StatCard, errMsg, useToast } from "@/components/ui";

export default function UserOverview() {
  const [d, setD] = useState<any>(null); const { push } = useToast();
  useEffect(() => { api<any>("/dashboard/user").then(setD).catch(e => push(errMsg(e), false)); }, []); // eslint-disable-line
  return <DashboardShell role="user" title="Buyer Dashboard">
    {!d ? <Spinner /> : <>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Total orders" value={d.totalOrders} /><StatCard label="Total spent" value={"৳" + Number(d.totalSpent).toLocaleString()} /><StatCard label="Wishlist items" value={d.wishlistCount} /></div>
      <h2 className="font-black text-lg mt-8 mb-3">Recent orders</h2>
      {d.recentOrders.length === 0 ? <EmptyState title="No orders yet" hint="Browse listings and place your first order." /> : <OrderTable orders={d.recentOrders} detailBase="/dashboard/user/orders" />}
      {!!d.recentReviews?.length && <><h2 className="font-black text-lg mt-8 mb-3">Recent reviews</h2>
        <div className="grid md:grid-cols-2 gap-4">{d.recentReviews.map((r: any) => <div key={r.id || r._id} className="bg-white border border-zinc-200 rounded-2xl p-4">
          <p className="text-amber-500">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)} <span className="text-zinc-500 text-sm">{r.comment}</span></p></div>)}</div></>}
      <p className="mt-6 text-sm"><Link href="/listings" className="text-teal-700 font-bold">Browse listings →</Link></p>
    </>}
  </DashboardShell>;
}
