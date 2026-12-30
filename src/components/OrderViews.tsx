"use client";
import Link from "next/link";
import { fmtBDT } from "@/lib/api";
import { badge } from "./ui";

export function OrderTable({ orders, detailBase }: { orders: any[]; detailBase: string }) {
  return <div className="bg-white border border-zinc-200 rounded-2xl overflow-x-auto">
    <table className="w-full text-sm min-w-[640px]">
      <thead><tr className="text-left text-xs uppercase text-zinc-400 border-b border-zinc-100">
        <th className="p-4">Order</th><th className="p-4">Item</th><th className="p-4">Amount</th><th className="p-4">Payment</th><th className="p-4">Status</th><th className="p-4"></th></tr></thead>
      <tbody>{orders.map(o => <tr key={o.id} className="border-b border-zinc-50 hover:bg-zinc-50">
        <td className="p-4 font-mono text-xs">#{String(o.id).slice(-8)}</td>
        <td className="p-4"><div className="flex items-center gap-3">{o.listingSnapshot?.image && <img src={o.listingSnapshot.image} alt="" className="w-11 h-11 rounded-lg object-cover" />}<span className="font-semibold">{o.listingSnapshot?.title || o.listingId}</span></div></td>
        <td className="p-4 font-bold">{fmtBDT(o.amount)}</td><td className="p-4">{badge(o.paymentStatus)}</td><td className="p-4">{badge(o.status)}</td>
        <td className="p-4"><Link href={`${detailBase}/${o.id}`} className="text-teal-700 font-bold hover:underline">Details</Link></td></tr>)}</tbody>
    </table></div>;
}
