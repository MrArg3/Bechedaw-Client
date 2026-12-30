"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, imgbbUpload } from "@/lib/api";
import { btnPrimary, errMsg, inputCls, labelCls, useToast } from "./ui";

export default function ListingForm({ initial, listingId }: { initial?: any; listingId?: string }) {
  const router = useRouter(); const { push } = useToast();
  const [cats, setCats] = useState<any[]>([]);
  const [f, setF] = useState({ title: "", description: "", categoryId: "", condition: "used", price: "", location: "", images: "" });
  const [busy, setBusy] = useState(false);
  useEffect(() => { api<any[]>("/categories").then(setCats).catch(() => {}); }, []);
  useEffect(() => { if (initial) setF({ title: initial.title || "", description: initial.description || "", categoryId: initial.categoryId || "", condition: initial.condition || "used", price: String(initial.price || ""), location: initial.location || "", images: (initial.images || []).join("\n") }); }, [initial]);
  const set = (k: string, v: string) => setF(s => ({ ...s, [k]: v }));
  const onFile = async (file?: File) => { if (!file) return; try { const url = await imgbbUpload(file); setF(s => ({ ...s, images: s.images ? s.images + "\n" + url : url })); push("Image uploaded"); } catch (e) { push(errMsg(e), false); } };
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setBusy(true);
    const payload = { ...f, price: Number(f.price), images: f.images.split("\n").map(s => s.trim()).filter(Boolean) };
    try {
      if (listingId) { await api(`/listings/${listingId}`, { method: "PUT", body: JSON.stringify(payload) }); push("Listing updated"); }
      else { await api("/listings", { method: "POST", body: JSON.stringify(payload) }); push("Listing submitted for admin approval"); }
      router.push("/dashboard/seller/listings");
    } catch (err) { push(errMsg(err), false); } finally { setBusy(false); } };
  return <form onSubmit={submit} className="bg-white border border-zinc-200 rounded-3xl p-6 space-y-4 max-w-2xl">
    <div><label className={labelCls}>Title *</label><input className={inputCls} required value={f.title} onChange={e => set("title", e.target.value)} placeholder="e.g. iPhone 12 (128GB) like new" /></div>
    <div><label className={labelCls}>Description</label><textarea className={inputCls} rows={4} value={f.description} onChange={e => set("description", e.target.value)} /></div>
    <div className="grid sm:grid-cols-2 gap-4">
      <div><label className={labelCls}>Category *</label><select className={inputCls} required value={f.categoryId} onChange={e => set("categoryId", e.target.value)}><option value="">Select…</option>{cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
      <div><label className={labelCls}>Condition</label><select className={inputCls} value={f.condition} onChange={e => set("condition", e.target.value)}>{["new", "like-new", "used", "refurbished"].map(c => <option key={c} value={c}>{c.replace("-", " ")}</option>)}</select></div></div>
    <div className="grid sm:grid-cols-2 gap-4">
      <div><label className={labelCls}>Price (৳) *</label><input className={inputCls} type="number" min="1" required value={f.price} onChange={e => set("price", e.target.value)} /></div>
      <div><label className={labelCls}>Location</label><input className={inputCls} value={f.location} onChange={e => set("location", e.target.value)} placeholder="City / area" /></div></div>
    <div><label className={labelCls}>Image URLs (one per line)</label><textarea className={inputCls} rows={3} value={f.images} onChange={e => set("images", e.target.value)} placeholder="https://…" />
      <label className="inline-block mt-2 bg-zinc-100 hover:bg-zinc-200 font-semibold px-4 py-2 rounded-xl text-sm cursor-pointer">Upload image<input type="file" accept="image/*" className="hidden" onChange={e => onFile(e.target.files?.[0])} /></label></div>
    <p className="text-xs text-zinc-400">New listings start as <b>pending</b> and appear publicly after admin approval.</p>
    <button disabled={busy} className={btnPrimary}>{busy ? "Saving…" : listingId ? "Save changes" : "Submit listing"}</button>
  </form>;
}
