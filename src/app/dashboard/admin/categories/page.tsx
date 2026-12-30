"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { Confirm, Spinner, btnPrimary, errMsg, inputCls, labelCls, useToast } from "@/components/ui";

export default function AdminCategories() {
  const [cats, setCats] = useState<any[] | null>(null); const [f, setF] = useState({ name: "", description: "", image: "" }); const { push } = useToast(); const [delId, setDelId] = useState("");
  const [edit, setEdit] = useState<any>(null);
  const load = () => api<any[]>("/categories").then(setCats).catch(e => { setCats([]); push(errMsg(e), false); });
  useEffect(() => { load(); }, []); // eslint-disable-line
  const submit = async (e: React.FormEvent) => { e.preventDefault();
    try { if (edit) { await api(`/categories/${edit.id}`, { method: "PUT", body: JSON.stringify(f) }); push("Category updated"); }
      else { await api("/categories", { method: "POST", body: JSON.stringify(f) }); push("Category created"); }
      setF({ name: "", description: "", image: "" }); setEdit(null); load(); } catch (err) { push(errMsg(err), false); } };
  const del = async () => { try { await api(`/categories/${delId}`, { method: "DELETE" }); push("Category deleted"); setDelId(""); load(); } catch (e) { push(errMsg(e), false); setDelId(""); } };
  return <DashboardShell role="admin" title="Manage Categories">
    <form onSubmit={submit} className="bg-white border border-zinc-200 rounded-3xl p-6 space-y-4 max-w-xl mb-6">
      <h3 className="font-black">{edit ? "Edit category" : "Add category"}</h3>
      <div><label className={labelCls}>Name *</label><input className={inputCls} required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} /></div>
      <div><label className={labelCls}>Description</label><input className={inputCls} value={f.description} onChange={e => setF({ ...f, description: e.target.value })} /></div>
      <div><label className={labelCls}>Image URL</label><input className={inputCls} value={f.image} onChange={e => setF({ ...f, image: e.target.value })} /></div>
      <div className="flex gap-2"><button className={btnPrimary}>{edit ? "Save" : "Create"}</button>{edit && <button type="button" onClick={() => { setEdit(null); setF({ name: "", description: "", image: "" }); }} className="border border-zinc-300 font-bold px-4 rounded-xl">Cancel</button>}</div>
    </form>
    {cats === null ? <Spinner /> : <div className="space-y-2">{cats.map(c => <div key={c.id} className="bg-white border border-zinc-200 rounded-xl px-4 py-3 flex items-center gap-3 flex-wrap">
      {c.image && <img src={c.image} alt="" className="w-12 h-10 rounded-lg object-cover" />}
      <div className="flex-1 min-w-[160px]"><p className="font-bold">{c.name}</p><p className="text-xs text-zinc-400">{c.listingCount} listings</p></div>
      <button onClick={() => { setEdit(c); setF({ name: c.name, description: c.description || "", image: c.image || "" }); }} className="text-teal-700 font-bold text-sm">Edit</button>
      <button onClick={() => setDelId(c.id)} className="text-red-600 font-bold text-sm">Delete</button></div>)}</div>}
    <Confirm open={!!delId} title="Delete this category?" onCancel={() => setDelId("")} onConfirm={del} />
  </DashboardShell>;
}
