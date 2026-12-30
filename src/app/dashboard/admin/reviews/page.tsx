"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { Confirm, EmptyState, Spinner, errMsg, useToast } from "@/components/ui";
export default function AdminReviews() {
  const [reviews, setReviews] = useState<any[] | null>(null); const { push } = useToast(); const [delId, setDelId] = useState("");
  const load = () => api<any[]>("/reviews").then(setReviews).catch(e => { setReviews([]); push(errMsg(e), false); });
  useEffect(() => { load(); }, []); // eslint-disable-line
  const del = async () => { try { await api(`/reviews/${delId}`, { method: "DELETE" }); push("Review removed"); setDelId(""); load(); } catch (e) { push(errMsg(e), false); } };
  return <DashboardShell role="admin" title="Manage Reviews">
    {reviews === null ? <Spinner /> : reviews.length === 0 ? <EmptyState title="No reviews yet" />
      : <div className="space-y-3">{reviews.map(r => <div key={r.id || r._id} className="bg-white border border-zinc-200 rounded-2xl p-5 flex justify-between gap-4 flex-wrap">
          <div><p className="text-amber-500">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)} <span className="text-zinc-600 text-sm ml-2">{r.comment}</span></p>
          <p className="text-xs text-zinc-400 mt-1">By {r.reviewer?.name || "buyer"} · {new Date(r.createdAt).toLocaleDateString()}</p></div>
          <button onClick={() => setDelId(r.id || r._id)} className="text-red-600 font-bold text-sm">Remove</button></div>)}</div>}
    <Confirm open={!!delId} title="Remove this review?" onCancel={() => setDelId("")} onConfirm={del} />
  </DashboardShell>;
}
