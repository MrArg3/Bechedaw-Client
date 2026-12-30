"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { Spinner, badge, btnGhost, errMsg, inputCls, useToast } from "@/components/ui";

export default function AdminUsers() {
  const [users, setUsers] = useState<any[] | null>(null); const [search, setSearch] = useState(""); const [role, setRole] = useState(""); const { push } = useToast();
  const load = () => { const qs = new URLSearchParams(); if (search) qs.set("search", search); if (role) qs.set("role", role); qs.set("limit", "50");
    api<any[]>(`/users?${qs}`).then(setUsers).catch(e => { setUsers([]); push(errMsg(e), false); }); };
  useEffect(() => { load(); }, []); // eslint-disable-line
  const act = async (id: string, url: string, body: any, okMsg: string) => { try { await api(url, { method: "PATCH", body: JSON.stringify(body) }); push(okMsg); load(); } catch (e) { push(errMsg(e), false); } };
  return <DashboardShell role="admin" title="Manage Users">
    <form onSubmit={e => { e.preventDefault(); load(); }} className="flex flex-wrap gap-2 mb-4">
      <input className={inputCls + " max-w-xs"} placeholder="Search name or email…" value={search} onChange={e => setSearch(e.target.value)} />
      <select className={inputCls + " max-w-[180px]"} value={role} onChange={e => setRole(e.target.value)}><option value="">All roles</option><option>user</option><option>seller</option><option>admin</option></select>
      <button className="bg-teal-700 text-white font-bold px-4 rounded-xl">Search</button></form>
    {users === null ? <Spinner /> : <div className="bg-white border border-zinc-200 rounded-2xl overflow-x-auto"><table className="w-full text-sm min-w-[680px]">
      <thead><tr className="text-left text-xs uppercase text-zinc-400 border-b border-zinc-100"><th className="p-4">User</th><th className="p-4">Role</th><th className="p-4">Seller status</th><th className="p-4">Joined</th><th className="p-4">Actions</th></tr></thead>
      <tbody>{users.map(u => <tr key={u.id} className="border-b border-zinc-50">
        <td className="p-4"><p className="font-bold">{u.name} {u.isBanned && <span className="text-red-600 text-xs">· BANNED</span>}</p><p className="text-xs text-zinc-400">{u.email}</p></td>
        <td className="p-4 capitalize font-semibold">{u.role}</td><td className="p-4">{u.role === "seller" ? badge(u.sellerStatus) : "—"}</td>
        <td className="p-4 text-zinc-500">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : ""}</td>
        <td className="p-4"><div className="flex gap-2 flex-wrap">
          {u.role === "user" && <button onClick={() => act(u.id, `/users/${u.id}/promote-seller`, {}, "Promoted to approved seller")} className="text-teal-700 font-bold text-xs">Promote to seller</button>}
          <button onClick={() => act(u.id, `/users/${u.id}/ban`, { isBanned: !u.isBanned }, u.isBanned ? "User unbanned" : "User banned")} className={`${btnGhost} !py-1.5 !px-3 text-xs ${u.isBanned ? "text-emerald-700" : "text-red-600"}`}>{u.isBanned ? "Unban" : "Ban"}</button>
        </div></td></tr>)}</tbody></table></div>}
  </DashboardShell>;
}
