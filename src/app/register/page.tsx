"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { imgbbUpload } from "@/lib/api";
import { useAuth, dashboardPath } from "@/lib/auth";
import { btnPrimary, errMsg, inputCls, labelCls, useToast } from "@/components/ui";

export default function RegisterPage() {
  const [f, setF] = useState({ name: "", email: "", password: "", phone: "", address: "", profileImage: "", roleWanted: "user", businessName: "", businessDescription: "" });
  const [busy, setBusy] = useState(false); const { register } = useAuth(); const router = useRouter(); const { push } = useToast();
  const set = (k: string, v: string) => setF(s => ({ ...s, [k]: v }));
  const onFile = async (file?: File) => { if (!file) return; try { set("profileImage", await imgbbUpload(file)); push("Profile image uploaded"); } catch (e) { push(errMsg(e), false); } };
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setBusy(true);
    try { const u = await register(f); push(f.roleWanted === "seller" ? "Seller account created — pending admin approval" : "Account created! Welcome to Bechedaw."); router.push(dashboardPath(u)); }
    catch (err) { push(errMsg(err), false); } finally { setBusy(false); } };
  return <div className="max-w-xl mx-auto px-4 py-12">
    <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
      <h1 className="text-2xl font-black text-center">Create your account</h1><p className="text-center text-sm text-zinc-500 mt-1">Buy instantly — or register to sell (admin approval required)</p>
      <div className="grid grid-cols-2 gap-3 mt-6">
        {([["user", "🛍️ I want to Buy"], ["seller", "🏪 I want to Sell"]] as const).map(([v, t]) => (
          <button key={v} type="button" onClick={() => set("roleWanted", v)} className={`border-2 rounded-2xl py-3 font-bold text-sm ${f.roleWanted === v ? "border-teal-700 bg-teal-50 text-teal-800" : "border-zinc-200"}`}>{t}</button>))}
      </div>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <div><label className={labelCls}>Full name *</label><input className={inputCls} required value={f.name} onChange={e => set("name", e.target.value)} /></div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className={labelCls}>Email *</label><input className={inputCls} type="email" required value={f.email} onChange={e => set("email", e.target.value)} /></div>
          <div><label className={labelCls}>Password *</label><input className={inputCls} type="password" required value={f.password} onChange={e => set("password", e.target.value)} placeholder="6+ chars, upper + lower" /></div></div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className={labelCls}>Phone</label><input className={inputCls} value={f.phone} onChange={e => set("phone", e.target.value)} placeholder="01XXXXXXXXX" /></div>
          <div><label className={labelCls}>Address / City</label><input className={inputCls} value={f.address} onChange={e => set("address", e.target.value)} placeholder="Dhaka" /></div></div>
        <div><label className={labelCls}>Profile image URL (or upload)</label>
          <div className="flex gap-2"><input className={inputCls} value={f.profileImage} onChange={e => set("profileImage", e.target.value)} placeholder="https://…" />
          <label className="bg-zinc-100 hover:bg-zinc-200 font-semibold px-4 py-2.5 rounded-xl text-sm cursor-pointer whitespace-nowrap">Upload<input type="file" accept="image/*" className="hidden" onChange={e => onFile(e.target.files?.[0])} /></label></div></div>
        {f.roleWanted === "seller" && <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-3">
          <p className="text-sm font-bold text-amber-800">Seller registration — you can login right away, but listings unlock after admin approval.</p>
          <div><label className={labelCls}>Business name</label><input className={inputCls} value={f.businessName} onChange={e => set("businessName", e.target.value)} /></div>
          <div><label className={labelCls}>Business description</label><textarea className={inputCls} rows={2} value={f.businessDescription} onChange={e => set("businessDescription", e.target.value)} /></div></div>}
        <button disabled={busy} className={btnPrimary + " w-full"}>{busy ? "Creating…" : "Create account"}</button>
      </form>
      <p className="text-sm text-center mt-5 text-zinc-500">Already registered? <Link href="/login" className="text-teal-700 font-bold">Login</Link></p>
    </div></div>;
}
