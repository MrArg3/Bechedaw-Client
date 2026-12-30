"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, fmtBDT } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import DashboardShell from "@/components/DashboardShell";
import { badge, btnGhost, btnPrimary, errMsg, inputCls, labelCls, useToast } from "@/components/ui";

export default function OrderDetail({ id }: { id: string }) { const { push } = useToast(); const { user } = useAuth();
  const [o, setO] = useState<any>(null); const [busy, setBusy] = useState(false);
  const [rating, setRating] = useState(5); const [comment, setComment] = useState(""); const [reviews, setReviews] = useState<any[]>([]);
  const load = () => api<any>(`/orders/${id}/payment-status`).then(setO).catch(e => push(errMsg(e), false));
  useEffect(() => { load(); }, []); // eslint-disable-line
  useEffect(() => { if (o?.sellerId) api<any[]>(`/reviews?sellerId=${o.sellerId}`).then(setReviews).catch(() => {}); }, [o?.sellerId]);
  if (!o) return <DashboardShell role={undefined} title="Order Details"><p className="py-10 text-zinc-500">Loading order…</p></DashboardShell>;
  const myReview = reviews.find((r: any) => r.orderId === id || r.orderId?._id === id);
  const act = async (status: string) => { setBusy(true);
    try { await api(`/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }); push(`Order marked ${status}`); load(); }
    catch (e) { push(errMsg(e), false); } finally { setBusy(false); } };
  const retryPay = async () => { setBusy(true);
    try { if (o.listingId) { const d = await api<any>("/orders/checkout", { method: "POST", body: JSON.stringify({ listingId: o.listingId, shippingAddress: o.shippingAddress || {} }) });
      if (d.url) { location.href = d.url; return; } if (d.mock) location.href = `/checkout/success?session_id=${d.sessionId}&orderId=${d.orderId}`;
    } else push("Listing reference missing", false); }
    catch (e) { push(errMsg(e), false); } finally { setBusy(false); } };
  const submitReview = async (e: React.FormEvent) => { e.preventDefault(); setBusy(true);
    try { await api("/reviews", { method: "POST", body: JSON.stringify({ orderId: id, rating, comment }) }); push("Thanks for your review!"); setComment(""); load(); }
    catch (err) { push(errMsg(err), false); } finally { setBusy(false); } };
  const steps = ["pending", "confirmed", "shipped", "delivered"];
  const stepIdx = steps.indexOf(o.status);
  return <DashboardShell role="user" title="Order Details">
    <div className="grid lg:grid-cols-5 gap-6 items-start">
      <div className="lg:col-span-3 space-y-5">
        <div className="bg-white border border-zinc-200 rounded-3xl p-6 flex gap-4">
          {o.listingSnapshot?.image && <img src={o.listingSnapshot.image} alt="" className="w-28 h-28 rounded-2xl object-cover" />}
          <div><h2 className="font-black text-xl">{o.listingSnapshot?.title}</h2>
            <p className="text-teal-800 font-extrabold text-lg mt-1">{fmtBDT(o.amount)}</p>
            <p className="text-xs text-zinc-400 font-mono mt-1">Order #{String(o.id).slice(-10)} · {new Date(o.createdAt).toLocaleString()}</p>
            <div className="flex gap-2 mt-3">{badge(o.status)}{badge(o.paymentStatus)}</div></div></div>
        <div className="bg-white border border-zinc-200 rounded-3xl p-6">
          <h3 className="font-bold mb-4">Order timeline</h3>
          <div className="flex items-center">{steps.map((s, i) => <div key={s} className="flex-1 flex items-center last:flex-none">
            <div className="text-center"><span className={`w-8 h-8 rounded-full grid place-items-center text-xs font-black mx-auto ${i <= stepIdx && stepIdx >= 0 ? "bg-teal-700 text-white" : "bg-zinc-200 text-zinc-500"}`}>{i + 1}</span><p className="text-[11px] mt-1 capitalize font-semibold">{s}</p></div>
            {i < steps.length - 1 && <div className={`h-1 flex-1 mx-1 rounded ${i < stepIdx ? "bg-teal-700" : "bg-zinc-200"}`} />}</div>)}</div>
          {o.status === "cancelled" && <p className="text-red-600 text-sm mt-3 font-semibold">This order was cancelled.</p>}
        </div>
        {o.status === "confirmed" && user && o.sellerId === (user.id || (user as any)._id) && <div className="bg-teal-50 border border-teal-200 rounded-2xl p-5"><p className="font-bold">Payment confirmed — ready to ship 📦</p><p className="text-sm text-zinc-600 mt-1">Ship the item, then mark this order as shipped so the buyer can confirm delivery.</p>
          <button disabled={busy} onClick={() => act("shipped")} className={btnPrimary + " mt-3"}>Mark as Shipped</button></div>}
        {o.status === "shipped" && <div className="bg-teal-50 border border-teal-200 rounded-2xl p-5"><p className="font-bold">Your item is on its way 🚚</p><p className="text-sm text-zinc-600 mt-1">Received it? Confirm delivery to unlock your review.</p>
          <button disabled={busy} onClick={() => act("delivered")} className={btnPrimary + " mt-3"}>Mark as Delivered</button></div>}
        {o.status === "delivered" && !myReview && <form onSubmit={submitReview} className="bg-white border border-zinc-200 rounded-3xl p-6">
          <h3 className="font-bold">Leave a review for the seller</h3>
          <div className="flex gap-1 mt-3">{[1, 2, 3, 4, 5].map(n => <button type="button" key={n} onClick={() => setRating(n)} className={`text-3xl ${n <= rating ? "text-amber-500" : "text-zinc-300"}`}>★</button>)}</div>
          <div className="mt-3"><label className={labelCls}>Comment</label><textarea className={inputCls} rows={3} value={comment} onChange={e => setComment(e.target.value)} placeholder="How was the product and seller?" /></div>
          <button disabled={busy} className={btnPrimary + " mt-4"}>Submit review</button></form>}
        {myReview && <div className="bg-white border border-zinc-200 rounded-3xl p-6"><h3 className="font-bold">Your review</h3><p className="text-amber-500 mt-1">{"★".repeat(myReview.rating)}{"☆".repeat(5 - myReview.rating)}</p><p className="text-zinc-600 text-sm mt-1">{myReview.comment}</p></div>}
      </div>
      <div className="lg:col-span-2 space-y-5">
        <div className="bg-white border border-zinc-200 rounded-3xl p-6">
          <h3 className="font-bold mb-3">Seller</h3>
          <div className="flex items-center gap-3">{o.seller?.profileImage ? <img src={o.seller.profileImage} alt="" className="w-11 h-11 rounded-full object-cover" /> : <span className="w-11 h-11 rounded-full bg-teal-100 grid place-items-center font-black text-teal-800">{o.seller?.name?.[0] || "S"}</span>}
            <div><p className="font-bold">{o.seller?.name || "Seller"}</p><p className="text-xs text-zinc-400">{o.seller?.email || ""}</p></div></div>
          <h3 className="font-bold mt-5 mb-2">Shipping address</h3>
          <p className="text-sm text-zinc-600 whitespace-pre-wrap">{typeof o.shippingAddress === "string" ? o.shippingAddress : [o.shippingAddress?.name, o.shippingAddress?.phone, o.shippingAddress?.address].filter(Boolean).join("\n") || "—"}</p>
        </div>
        <div className="bg-white border border-zinc-200 rounded-3xl p-6 space-y-2">
          {o.paymentStatus === "unpaid" && o.status === "pending" && <button disabled={busy} onClick={retryPay} className={btnPrimary + " w-full"}>Retry payment with Stripe</button>}
          {o.paymentStatus === "paid" && <button onClick={() => window.print()} className={btnGhost + " w-full"}>🧾 Download receipt (print)</button>}
          <Link href="/dashboard/user/orders" className={btnGhost + " w-full"}>← All my orders</Link>
        </div>
      </div>
    </div>
  </DashboardShell>;
}
