"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api, fmtBDT } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { FALLBACK_IMG } from "@/components/ListingCard";
import { EmptyState, Spinner, btnGhost, btnPrimary, errMsg, inputCls, labelCls, useToast } from "@/components/ui";

export default function ListingDetail({ id }: { id: string }) { const router = useRouter(); const { user } = useAuth(); const { push } = useToast();
  const [l, setL] = useState<any>(null); const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const [busy, setBusy] = useState(false); const [wish, setWish] = useState(false);
  const [ship, setShip] = useState({ name: "", phone: "", address: "" });
  useEffect(() => { api<any>(`/listings/${id}`).then(setL).catch(e => setError(errMsg(e))).finally(() => setLoading(false)); }, [id]);
  useEffect(() => { if (user) setWish((user.wishlist || []).includes(id)); }, [user, id]);
  if (loading) return <Spinner label="Loading listing…" />;
  if (error || !l) return <div className="max-w-3xl mx-auto px-4 py-16"><EmptyState title="Listing not found" hint={error || "This listing may have been removed or is awaiting approval."} /><div className="text-center mt-4"><Link href="/listings" className="text-teal-700 font-bold">← Back to listings</Link></div></div>;
  const buy = async () => {
    if (!user) { router.push(`/login?next=${encodeURIComponent(`/listings/${id}`)}`); return; }
    setBusy(true);
    try {
      const d = await api<any>("/orders/checkout", { method: "POST", body: JSON.stringify({ listingId: id, shippingAddress: ship }) });
      if (d.url) { window.location.href = d.url; return; }
      if (d.mock) { push("Mock payment order created — verifying…"); router.push(`/checkout/success?session_id=${d.sessionId}&orderId=${d.orderId}`); return; }
      push("Checkout session created. Redirecting…");
    } catch (e) { push(errMsg(e), false); } finally { setBusy(false); }
  };
  const toggleWish = async () => {
    if (!user) { router.push("/login"); return; }
    try { if (wish) { await api(`/users/wishlist/${id}`, { method: "DELETE" }); setWish(false); push("Removed from wishlist"); }
      else { await api(`/users/wishlist/${id}`, { method: "POST" }); setWish(true); push("Added to wishlist ♥"); } }
    catch (e) { push(errMsg(e), false); }
  };
  const own = user && (String((user as any)._id || user.id) === l.sellerId);
  return <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-5 gap-8">
    <div className="lg:col-span-3">
      <img src={l.images?.[0] || FALLBACK_IMG} alt={l.title} className="w-full h-[420px] object-cover rounded-3xl border border-zinc-200" />
      {l.images?.length > 1 && <div className="flex gap-3 mt-3">{l.images.map((s: string, i: number) => <img key={i} src={s} alt="" className="w-24 h-20 object-cover rounded-xl border" onClick={e => { const main = (e.target as HTMLImageElement).closest("div")?.previousElementSibling as HTMLImageElement; if (main) main.src = s; }} />)}</div>}
      <h1 className="text-3xl font-black mt-6">{l.title}</h1>
      <div className="flex flex-wrap gap-2 mt-3 text-[12px] font-semibold">
        <span className="bg-teal-50 text-teal-800 px-3 py-1 rounded-full">{l.category?.name || "Category"}</span>
        <span className="bg-zinc-100 px-3 py-1 rounded-full capitalize">{l.condition?.replace("-", " ")}</span>
        {l.location && <span className="bg-zinc-100 px-3 py-1 rounded-full">📍 {l.location}</span>}
        <span className="bg-zinc-100 px-3 py-1 rounded-full">👁 {l.views} views</span>{l.isFeatured && <span className="bg-amber-500 text-white px-3 py-1 rounded-full">Featured</span>}
      </div>
      <p className="text-zinc-700 leading-relaxed mt-5 whitespace-pre-wrap">{l.description || "No description provided."}</p>
    </div>
    <aside className="lg:col-span-2">
      <div className="bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm sticky top-24">
        <p className="text-3xl font-black text-teal-800">{fmtBDT(l.price)}</p>
        <p className="text-sm text-zinc-500 mt-1">Seller: <span className="font-semibold text-zinc-800">{l.seller?.name || "Verified seller"}</span></p>
        <p className="text-xs text-zinc-400 mt-1">🔒 Payment is processed by Stripe and verified on our server before the seller ships.</p>
        {!own && <>
          <div className="mt-5 space-y-3">
            <div><label className={labelCls}>Your name (for delivery)</label><input className={inputCls} value={ship.name} onChange={e => setShip({ ...ship, name: e.target.value })} placeholder={user?.name || ""} /></div>
            <div><label className={labelCls}>Phone</label><input className={inputCls} value={ship.phone} onChange={e => setShip({ ...ship, phone: e.target.value })} placeholder="01XXXXXXXXX" /></div>
            <div><label className={labelCls}>Shipping address</label><textarea className={inputCls} rows={2} value={ship.address} onChange={e => setShip({ ...ship, address: e.target.value })} placeholder={user?.address || "House, road, area, city"} /></div>
          </div>
          <button onClick={buy} disabled={busy} className={btnPrimary + " w-full mt-5"}>{busy ? "Creating secure checkout…" : "Buy Now — pay with Stripe"}</button>
          <button onClick={toggleWish} className={btnGhost + " w-full mt-2"}>{wish ? "♥ In your wishlist" : "♡ Add to wishlist"}</button>
        </>}
        {own && <p className="mt-4 text-sm bg-teal-50 text-teal-800 rounded-xl p-3">This is your listing. <Link href={`/dashboard/seller/listings/${l.id}/edit`} className="font-bold underline">Edit it</Link></p>}
      </div>
    </aside>
  </div>;
}
