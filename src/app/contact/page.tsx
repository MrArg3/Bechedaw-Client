"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { btnPrimary, errMsg, inputCls, labelCls, useToast } from "@/components/ui";
export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" }); const [busy, setBusy] = useState(false); const { push } = useToast();
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setBusy(true);
    try { await api("/contact", { method: "POST", body: JSON.stringify(f) }); push("Message sent — we'll reply soon!"); setF({ name: "", email: "", subject: "", message: "" }); }
    catch (err) { push(errMsg(err), false); } finally { setBusy(false); } };
  return <div className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-5 gap-8">
    <div className="md:col-span-2"><h1 className="text-3xl font-black">Contact us</h1>
      <p className="text-zinc-500 text-sm mt-3 leading-relaxed">Questions about an order, selling, or payments? Send us a message and the Bechedaw team will get back to you.</p>
      <div className="mt-6 space-y-3 text-sm"><p>📍 Dhaka, Bangladesh</p><p>✉️ hello@bechedaw.com</p><p>📞 +880 1700-000000 (Sun–Thu, 9am–6pm)</p></div></div>
    <form onSubmit={submit} className="md:col-span-3 bg-white border border-zinc-200 rounded-3xl p-6 space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label className={labelCls}>Name *</label><input className={inputCls} required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
        <div><label className={labelCls}>Email *</label><input className={inputCls} type="email" required value={f.email} onChange={e => setF({ ...f, email: e.target.value })} /></div></div>
      <div><label className={labelCls}>Subject</label><input className={inputCls} value={f.subject} onChange={e => setF({ ...f, subject: e.target.value })} /></div>
      <div><label className={labelCls}>Message *</label><textarea className={inputCls} rows={5} required value={f.message} onChange={e => setF({ ...f, message: e.target.value })} /></div>
      <button disabled={busy} className={btnPrimary}>{busy ? "Sending…" : "Send message"}</button>
    </form></div>;
}
