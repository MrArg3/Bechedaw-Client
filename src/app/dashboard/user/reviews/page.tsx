"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { EmptyState, Spinner, errMsg, useToast } from "@/components/ui";
export default function MyReviews() {
  const [reviews, setReviews] = useState<any[] | null>(null); const { push } = useToast();
  useEffect(() => { api<any[]>("/reviews/mine").then(setReviews).catch(e => { setReviews([]); push(errMsg(e), false); }); }, []); // eslint-disable-line
  return <DashboardShell role="user" title="My Reviews">
    {reviews === null ? <Spinner /> : reviews.length === 0 ? <EmptyState title="No reviews yet" hint="Reviews unlock after an order is delivered." />
      : <div className="grid md:grid-cols-2 gap-4">{reviews.map(r => <div key={r.id || r._id} className="bg-white border border-zinc-200 rounded-2xl p-5">
          <p className="text-amber-500">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
          <p className="text-zinc-700 text-sm mt-2">{r.comment || "(no comment)"}</p>
          <p className="text-xs text-zinc-400 mt-2">{new Date(r.createdAt).toLocaleDateString()} · one review per delivered order</p></div>)}</div>}
  </DashboardShell>;
}
