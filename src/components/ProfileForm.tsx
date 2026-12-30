"use client";
import { useEffect, useState } from "react";
import { api, imgbbUpload } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { btnPrimary, errMsg, inputCls, labelCls, useToast } from "./ui";

export default function ProfileForm({ seller = false }: { seller?: boolean }) {
  const { user, refresh } = useAuth(); const { push } = useToast();
  const [f, setF] = useState({ name: "", profileImage: "", phone: "", address: "", businessName: "", businessDescription: "" }); const [busy, setBusy] = useState(false);
  useEffect(() => { if (user) setF({ name: user.name || "", profileImage: user.profileImage || "", phone: user.phone || "", address: user.address || "", businessName: user.businessName || "", businessDescription: user.businessDescription || "" }); }, [user]);
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setBusy(true);
    try { await api("/auth/profile", { method: "PATCH", body: JSON.stringify(f) }); await refresh(); push("Profile updated"); }
    catch (err) { push(errMsg(err), false); } finally { setBusy(false); } };
  const onFile = async (file?: File) => { if (!file) return; try { const url = await imgbbUpload(file); setF(s => ({ ...s, profileImage: url })); } catch (e) { push(errMsg(e), false); } };
  const set = (k: string, v: string) => setF(s => ({ ...s, [k]: v }));
  return <form onSubmit={submit} className="bg-white border border-zinc-200 rounded-3xl p-6 space-y-4 max-w-2xl">
    <div className="flex items-center gap-4">
      {f.profileImage ? <img src={f.profileImage} alt="" className="w-20 h-20 rounded-full object-cover" /> : <span className="w-20 h-20 rounded-full bg-teal-100 grid place-items-center text-2xl font-black text-teal-800">{f.name?.[0] || "?"}</span>}
      <label className="bg-zinc-100 hover:bg-zinc-200 font-semibold px-4 py-2.5 rounded-xl text-sm cursor-pointer">Upload photo<input type="file" accept="image/*" className="hidden" onChange={e => onFile(e.target.files?.[0])} /></label></div>
    <div><label className={labelCls}>Profile image URL</label><input className={inputCls} value={f.profileImage} onChange={e => set("profileImage", e.target.value)} /></div>
    <div className="grid sm:grid-cols-2 gap-4">
      <div><label className={labelCls}>Name</label><input className={inputCls} value={f.name} onChange={e => set("name", e.target.value)} /></div>
      <div><label className={labelCls}>Phone</label><input className={inputCls} value={f.phone} onChange={e => set("phone", e.target.value)} /></div></div>
    <div><label className={labelCls}>Address</label><input className={inputCls} value={f.address} onChange={e => set("address", e.target.value)} /></div>
    {seller && <><div><label className={labelCls}>Business name</label><input className={inputCls} value={f.businessName} onChange={e => set("businessName", e.target.value)} /></div>
      <div><label className={labelCls}>Business description</label><textarea className={inputCls} rows={3} value={f.businessDescription} onChange={e => set("businessDescription", e.target.value)} /></div></>}
    <button disabled={busy} className={btnPrimary}>{busy ? "Saving…" : "Save profile"}</button>
  </form>;
}
