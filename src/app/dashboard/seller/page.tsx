"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import DashboardShell from "@/components/DashboardShell";
import SellerApplicationForm from "@/components/SellerApplicationForm";
import { OrderTable } from "@/components/OrderViews";
import { Spinner, StatCard, errMsg, useToast } from "@/components/ui";

export default function SellerOverview() {
  const { user } = useAuth(); const [d, setD] = useState<any>(null); const { push } = useToast();
  const approved = user?.sellerStatus === "approved";
  useEffect(() => { if (approved) api<any>("/dashboard/seller").then(setD).catch(e => push(errMsg(e), false)); }, [approved]); // eslint-disable-line
  return <DashboardShell role="seller" title="Seller Dashboard">
    {!approved ? <div className="max-w-2xl">
      <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 mb-6">
        <h2 className="font-black text-lg text-amber-900">⏳ Seller approval {user?.sellerStatus === "rejected" ? "needed" : "pending"}</h2>
        <p className="text-sm text-amber-800 mt-1">Status: <b className="capitalize">{user?.sellerStatus}</b>. You can log in and browse as a buyer, but listing creation unlocks only after an admin approves your application.</p></div>
      <SellerApplicationForm /></div>
    : !d ? <Spinner /> : <>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Total listings" value={d.totalListings} /><StatCard label="Active listings" value={d.activeListings} /><StatCard label="Pending approval" value={d.pendingListings} />
        <StatCard label="Sold listings" value={d.soldListings} /><StatCard label="Orders received" value={d.totalOrders} /><StatCard label="Total revenue" value={"৳" + Number(d.totalRevenue).toLocaleString()} />
        <StatCard label="Pending shipments" value={d.pendingShipments} sub="Confirmed orders awaiting shipment" /></div>
      <h2 className="font-black text-lg mt-8 mb-3">Recent orders</h2>
      {d.recentOrders.length === 0 ? <p className="text-zinc-500 text-sm">No sales yet — share your listings to get your first order.</p> : <OrderTable orders={d.recentOrders} detailBase="/dashboard/user/orders" />}
      <p className="mt-5 text-sm"><Link href="/dashboard/seller/listings/create" className="text-teal-700 font-bold">+ Create a new listing</Link></p>
    </>}
  </DashboardShell>;
}
