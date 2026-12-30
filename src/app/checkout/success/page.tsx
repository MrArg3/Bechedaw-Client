"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { checkoutVerify, fmtBDT } from "@/lib/api";
import { Spinner, btnGhost, btnPrimary, errMsg } from "@/components/ui";

// Payment is confirmed ONLY by the backend retrieving the Stripe session.
// A failed/timed-out verification never clears the session and can be retried.
function Inner() {
  const sp = useSearchParams();
  const sessionId = sp.get("session_id"); const orderId = sp.get("orderId");
  const [state, setState] = useState<"verifying" | "paid" | "unpaid" | "error">("verifying");
  const [order, setOrder] = useState<any>(null); const [msg, setMsg] = useState(""); const tries = useRef(0); const [stripeInfo, setStripeInfo] = useState<any>(null);
  const verify = async () => {
    if (!sessionId || !orderId) { setState("error"); setMsg("Missing payment session. Please open your orders page."); return; }
    setState("verifying");
    try {
      const d = await checkoutVerify(sessionId, orderId);
      setOrder(d.order); setStripeInfo(d.stripeInfo || null);
      if (d.unpaid) { setState("unpaid"); setMsg("Stripe reports this checkout is not paid yet. If you completed payment, wait a moment and check again."); return; }
      setState("paid");
    } catch (e: any) {
      tries.current++;
      if (e?.status === 401) { setMsg("Your session expired — please log in again, then retry verification. Your order is safe."); }
      else setMsg(errMsg(e) + " — you can safely retry; verification is idempotent.");
      setState("error");
    }
  };
  useEffect(() => { verify(); /* eslint-disable-next-line */ }, []);
  return <div className="max-w-lg mx-auto px-4 py-16 text-center">
    {state === "verifying" && <><div className="text-5xl mb-4">⏳</div><h1 className="text-2xl font-black">Verifying your payment…</h1><Spinner label="Confirming with Stripe on our server" /></>}
    {state === "paid" && <><div className="text-6xl mb-4">🎉</div><h1 className="text-2xl font-black text-teal-800">Payment successful!</h1>
      <p className="text-zinc-600 mt-2">{order?.listingSnapshot?.title} — <b>{fmtBDT(order?.amount || 0)}</b> confirmed. The seller has been notified to ship your order.</p>
      {stripeInfo && <div className="mt-5 bg-zinc-50 border border-zinc-200 rounded-2xl p-4 text-left text-sm space-y-1.5">
        <p><span className="text-zinc-400 font-semibold">Payment status:</span> <b className="capitalize text-emerald-700">{stripeInfo.payment_status}</b> <span className="text-zinc-400">(session: {stripeInfo.status})</span></p>
        {stripeInfo.customer_email && <p><span className="text-zinc-400 font-semibold">Customer email:</span> {stripeInfo.customer_email}</p>}
        {stripeInfo.payment_intent && <p className="break-all"><span className="text-zinc-400 font-semibold">Payment intent:</span> <span className="font-mono text-xs">{String(stripeInfo.payment_intent)}</span></p>}
        {stripeInfo.metadata?.orderId && <p><span className="text-zinc-400 font-semibold">Order:</span> <span className="font-mono text-xs">{String(stripeInfo.metadata.orderId)}</span></p>}
      </div>}
      <div className="flex gap-3 justify-center mt-6 flex-wrap"><Link href="/dashboard/user/orders" className={btnPrimary}>View My Orders</Link><Link href="/listings" className={btnGhost}>Continue browsing</Link></div></>}
    {state === "unpaid" && <><div className="text-5xl mb-4">🕐</div><h1 className="text-2xl font-black">Payment not completed yet</h1><p className="text-zinc-600 mt-2">{msg}</p>
      <div className="flex gap-3 justify-center mt-6"><button onClick={verify} className={btnPrimary}>Check again</button><Link href="/dashboard/user/orders" className={btnGhost}>My Orders</Link></div></>}
    {state === "error" && <><div className="text-5xl mb-4">⚠️</div><h1 className="text-2xl font-black">We couldn&apos;t verify yet</h1><p className="text-zinc-600 mt-2">{msg}</p>
      <div className="flex gap-3 justify-center mt-6 flex-wrap"><button onClick={verify} className={btnPrimary}>Retry verification</button><Link href="/dashboard/user/orders" className={btnGhost}>Go to My Orders</Link></div></>}
  </div>;
}
export default function SuccessPage() { return <Suspense><Inner /></Suspense>; }
