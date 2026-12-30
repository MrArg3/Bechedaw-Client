"use client";
import { useEffect, useState } from "react";
import { api, imgbbUpload } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { badge, btnPrimary, errMsg, inputCls, labelCls, useToast } from "./ui";

export default function SellerApplicationForm() {
  const { user, refresh } = useAuth(); const { push } = useToast();
  const [apps, setApps] = useState<any[] | null>(null);
  const [f, setF] = useState({ businessName: "", businessDescription: "", nidOrDocument: "" }); const [busy, setBusy] = useState(false);
  const load = () => api<any[]>("/seller-applications/mine").then(setApps).catch(() => setApps([]));
  useEffect(() => { if (user) load(); }, [user]);
  if (!user) return null;
  const latest = apps?.[0];
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setBusy(true);
    try { await api("/seller-applications", { method: "POST", body: JSON.stringify(f) }); push("Application submitted! Our admin will review it."); load(); refresh(); }
    catch (err) { push(errMsg(err), false); } finally { setBusy(false); } };
  const onFile = async (file?: File) => { if (!file) return; try { const url = await imgbbUpload(file); setF(s => ({ ...s, nidOrDocument: url })); push("Document uploaded"); } catch (e) { push(errMsg(e), false); } };
  return <div className="space-y-6">
    {latest && <div className="bg-white border border-zinc-200 rounded-2xl p-5"><h3 className="font-bold">Your latest application</h3>
      <p className="text-sm text-zinc-600 mt-1">{latest.businessName} · {badge(latest.status)} <span className="text-zinc-400">· {new Date(latest.createdAt).toLocaleDateString()}</span></p>
      {latest.status === "pending" && <p className="text-sm text-amber-700 mt-2">⏳ Under admin review. You can log in and browse as a buyer meanwhile.</p>}
      {latest.status === "approved" && <p className="text-sm text-emerald-700 mt-2">✅ Approved! Open your seller dashboard to create listings.</p>}
      {latest.status === "rejected" && <p className="text-sm text-red-600 mt-2">Your previous application was rejected — you may apply again below with more detail.</p>}</div>}
    {user.role !== "seller" || user.sellerStatus !== "approved" ? (
      !(latest?.status === "pending") && <form onSubmit={submit} className="bg-white border border-zinc-200 rounded-2xl p-6 space-y-4">
        <h3 className="font-black text-lg">Apply to become a seller</h3>
        <div><label className={labelCls}>Business name *</label><input className={inputCls} required value={f.businessName} onChange={e => setF({ ...f, businessName: e.target.value })} placeholder="e.g. Karim Electronics" /></div>
        <div><label className={labelCls}>Business description</label><textarea className={inputCls} rows={3} value={f.businessDescription} onChange={e => setF({ ...f, businessDescription: e.target.value })} /></div>
        <div><label className={labelCls}>NID / document (image URL or upload)</label>
          <div className="flex gap-2"><input className={inputCls} value={f.nidOrDocument} onChange={e => setF({ ...f, nidOrDocument: e.target.value })} placeholder="https://…" />
          <label className="bg-zinc-100 hover:bg-zinc-200 font-semibold px-4 py-2.5 rounded-xl text-sm cursor-pointer whitespace-nowrap">Upload<input type="file" accept="image/*" className="hidden" onChange={e => onFile(e.target.files?.[0])} /></label></div></div>
        <button disabled={busy} className={btnPrimary}>{busy ? "Submitting…" : "Submit application"}</button>
      </form>) : null}
  </div>;
}
