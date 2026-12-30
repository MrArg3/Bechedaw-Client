"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { btnGhost, btnPrimary } from "@/components/ui";
function Inner() {
  const orderId = useSearchParams().get("orderId");
  return <div className="max-w-lg mx-auto px-4 py-16 text-center">
    <div className="text-6xl mb-4">↩️</div><h1 className="text-2xl font-black">Checkout cancelled</h1>
    <p className="text-zinc-600 mt-2">No payment was taken. You are still logged in and your order is saved — you can retry payment from My Orders whenever you&apos;re ready.</p>
    <div className="flex gap-3 justify-center mt-6 flex-wrap">
      {orderId ? <Link href={`/dashboard/user/orders/${orderId}`} className={btnPrimary}>Retry payment</Link> : null}
      <Link href="/dashboard/user/orders" className={btnGhost}>My Orders</Link><Link href="/listings" className={btnGhost}>Browse listings</Link></div>
  </div>;
}
export default function CancelledPage() { return <Suspense><Inner /></Suspense>; }
