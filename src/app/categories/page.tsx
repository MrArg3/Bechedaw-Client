"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { EmptyState, Skeleton } from "@/components/ui";
export default function CategoriesPage() {
  const [cats, setCats] = useState<any[] | null>(null);
  useEffect(() => { api<any[]>("/categories").then(setCats).catch(() => setCats([])); }, []);
  return <div className="max-w-7xl mx-auto px-4 py-10">
    <h1 className="text-3xl font-black">Categories</h1><p className="text-zinc-500 text-sm mt-1">Browse approved listings by category.</p>
    {cats === null ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">{[1, 2, 3].map(i => <Skeleton key={i} className="h-48" />)}</div>
      : cats.length === 0 ? <div className="mt-8"><EmptyState title="No categories yet" hint="Categories are managed by the admin." /></div>
      : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">{cats.map(c => (
        <Link key={c.id} href={`/listings?category=${c.id}`} className="bg-white border border-zinc-200 rounded-3xl overflow-hidden hover:shadow-lg transition group">
          {c.image && <img src={c.image} alt="" className="w-full h-40 object-cover group-hover:scale-[1.02] transition" />}
          <div className="p-5"><h3 className="font-black text-lg group-hover:text-teal-700">{c.name}</h3>
          <p className="text-sm text-zinc-500 mt-1">{c.description || "Explore listings in this category."}</p>
          <p className="text-xs font-bold text-teal-700 mt-3">{c.listingCount} live listing{c.listingCount === 1 ? "" : "s"} →</p></div></Link>))}</div>}
  </div>;
}
