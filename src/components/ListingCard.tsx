"use client";
import Link from "next/link";
import { fmtBDT } from "@/lib/api";
export type Listing = { id: string; title: string; description?: string; price: number; images?: string[]; condition?: string; location?: string; category?: { name: string } | null; seller?: { name: string } | null; isFeatured?: boolean; views?: number };
export const FALLBACK_IMG = "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=900&q=80";
export default function ListingCard({ l }: { l: Listing }) {
  return <article className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition group">
    <Link href={`/listings/${l.id}`} className="block relative">
      <img src={l.images?.[0] || FALLBACK_IMG} alt={l.title} className="w-full h-48 object-cover" loading="lazy" />
      {l.isFeatured && <span className="absolute top-2 left-2 bg-amber-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">FEATURED</span>}
      <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[11px] px-2 py-0.5 rounded-full capitalize">{l.condition?.replace("-", " ")}</span>
    </Link>
    <div className="p-4">
      <p className="text-teal-700 font-extrabold text-lg">{fmtBDT(l.price)}</p>
      <Link href={`/listings/${l.id}`}><h3 className="font-bold leading-snug line-clamp-1 group-hover:text-teal-700">{l.title}</h3></Link>
      <p className="text-sm text-zinc-500 line-clamp-2 mt-1 min-h-10">{l.description}</p>
      <div className="flex flex-wrap gap-1.5 mt-3 text-[11px] font-semibold">
        {l.category?.name && <span className="bg-teal-50 text-teal-800 px-2 py-0.5 rounded-full">{l.category.name}</span>}
        {l.location && <span className="bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full">📍 {l.location}</span>}
        <span className="bg-zinc-100 text-zinc-600 px-2 py-0.5 rounded-full">👁 {l.views || 0}</span>
      </div>
      <Link href={`/listings/${l.id}`} className="mt-4 block text-center bg-teal-700 hover:bg-teal-800 text-white font-semibold py-2.5 rounded-xl text-sm transition">View Details</Link>
    </div></article>;
}
