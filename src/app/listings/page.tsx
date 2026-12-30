"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import ListingCard, { type Listing } from "@/components/ListingCard";
import { EmptyState, Skeleton, btnGhost, inputCls } from "@/components/ui";

function Browse() {
  const params = useSearchParams(); const router = useRouter();
  const [items, setItems] = useState<Listing[] | null>(null);
  const [meta, setMeta] = useState<any>(null); const [cats, setCats] = useState<any[]>([]);
  const [local, setLocal] = useState({ search: params.get("search") || "", category: params.get("category") || "", condition: "", location: "", minPrice: "", maxPrice: "", sort: "newest" });
  const page = parseInt(params.get("page") || "1", 10);
  useEffect(() => { api<any[]>("/categories").then(setCats).catch(() => {}); }, []);
  useEffect(() => {
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries({ search: params.get("search"), category: params.get("category"), condition: params.get("condition"), location: params.get("location"), minPrice: params.get("minPrice"), maxPrice: params.get("maxPrice"), sort: params.get("sort") })) if (v) qs.set(k, v);
    qs.set("page", String(page)); qs.set("limit", "12");
    setItems(null);
    api<any>(`/listings?${qs}`).then(d => { setItems(d); setMeta((d as any).pagination || null); }).catch(() => setItems([]));
  }, [params, page]);
  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    const qs = new URLSearchParams();
    Object.entries(local).forEach(([k, v]) => { if (v && !(k === "sort" && v === "newest")) qs.set(k, v); });
    router.push(`/listings?${qs}`);
  };
  const goPage = (p: number) => { const qs = new URLSearchParams(params.toString()); qs.set("page", String(p)); router.push(`/listings?${qs}`); };
  const totalPages = meta?.totalPages || 1;
  return <div className="max-w-7xl mx-auto px-4 py-8">
    <h1 className="text-3xl font-black">Browse Listings</h1><p className="text-zinc-500 text-sm mt-1">Approved, available products from verified sellers — searched on the server.</p>
    <form onSubmit={apply} className="bg-white border border-zinc-200 rounded-2xl p-4 mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <input className={inputCls} placeholder="Search title or description…" value={local.search} onChange={e => setLocal({ ...local, search: e.target.value })} />
      <select className={inputCls} value={local.category} onChange={e => setLocal({ ...local, category: e.target.value })}>
        <option value="">All categories</option>{cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
      <select className={inputCls} value={local.condition} onChange={e => setLocal({ ...local, condition: e.target.value })}>
        <option value="">Any condition</option>{["new", "like-new", "used", "refurbished"].map(c => <option key={c} value={c}>{c.replace("-", " ")}</option>)}</select>
      <input className={inputCls} placeholder="Location (e.g. Dhaka)" value={local.location} onChange={e => setLocal({ ...local, location: e.target.value })} />
      <input className={inputCls} type="number" min="0" placeholder="Min price ৳" value={local.minPrice} onChange={e => setLocal({ ...local, minPrice: e.target.value })} />
      <input className={inputCls} type="number" min="0" placeholder="Max price ৳" value={local.maxPrice} onChange={e => setLocal({ ...local, maxPrice: e.target.value })} />
      <select className={inputCls} value={local.sort} onChange={e => setLocal({ ...local, sort: e.target.value })}>
        <option value="newest">Newest first</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="popular">Most popular</option></select>
      <button className="bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl py-2.5">Apply filters</button>
    </form>
    <div className="mt-6">
      {items === null ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">{[1, 2, 3, 4, 5, 6, 7, 8].map(i => <Skeleton key={i} className="h-72" />)}</div>
        : items.length === 0 ? <EmptyState title="No listings match your filters" hint="Try a wider price range or clear the search." />
        : <><div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">{items.map(l => <ListingCard key={l.id} l={l} />)}</div>
          <div className="flex items-center justify-center gap-2 mt-8">
            <button disabled={page <= 1} onClick={() => goPage(page - 1)} className={btnGhost + " disabled:opacity-40"}>← Prev</button>
            <span className="text-sm font-semibold">Page {page} of {totalPages}{meta?.total ? ` · ${meta.total} results` : ""}</span>
            <button disabled={page >= totalPages} onClick={() => goPage(page + 1)} className={btnGhost + " disabled:opacity-40"}>Next →</button>
          </div></>}
    </div>
  </div>;
}
export default function ListingsPage() { return <Suspense><Browse /></Suspense>; }
