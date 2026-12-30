"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import ListingCard, { type Listing } from "@/components/ListingCard";
import { EmptyState, Skeleton } from "@/components/ui";

const CAT_ICONS: Record<string, string> = { Electronics: "📱", Furniture: "🛋️", Vehicles: "🚗", Books: "📚", Fashion: "👕", "Home Appliances": "🧺" };
export default function Home() {
  const [featured, setFeatured] = useState<Listing[] | null>(null);
  const [cats, setCats] = useState<any[]>([]); const [reviews, setReviews] = useState<any[]>([]);
  useEffect(() => {
    api<Listing[]>("/listings/featured").then(setFeatured).catch(() => setFeatured([]));
    api<any[]>("/categories").then(setCats).catch(() => {});
    api<any[]>("/reviews").then(r => setReviews(r.slice(0, 3))).catch(() => {});
  }, []);
  return <div>
    {/* HERO */}
    <section className="relative overflow-hidden bg-teal-950 text-white">
      <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1800&q=80" alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 py-20 sm:py-28">
        <span className="inline-block bg-amber-500 text-zinc-900 text-xs font-black px-3 py-1 rounded-full mb-4">BANGLADESH&apos;S COMMUNITY MARKETPLACE</span>
        <h1 className="text-4xl sm:text-6xl font-black leading-tight max-w-2xl">Buy it pre-loved.<br />Sell it <span className="text-amber-400">beche daw</span>.</h1>
        <p className="mt-4 text-teal-50/90 max-w-xl text-lg">Good products deserve a second life. Browse moderated listings from verified sellers, pay securely, and give great items a new home.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link href="/become-seller" className="bg-amber-500 hover:bg-amber-600 text-zinc-900 font-extrabold px-7 py-3.5 rounded-2xl">Start Selling →</Link>
          <Link href="/listings" className="bg-white/10 hover:bg-white/20 border border-white/40 font-bold px-7 py-3.5 rounded-2xl backdrop-blur">Explore Listings</Link>
        </div>
        <div className="flex gap-8 mt-10 text-sm"><div><p className="font-black text-xl">100%</p><p className="text-teal-100/80">Moderated listings</p></div><div><p className="font-black text-xl">Secure</p><p className="text-teal-100/80">Stripe payments</p></div><div><p className="font-black text-xl">64</p><p className="text-teal-100/80">Districts covered</p></div></div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-4 mt-12">
      <div className="flex items-end justify-between mb-5"><div><h2 className="text-2xl sm:text-3xl font-black">Featured Listings</h2><p className="text-zinc-500 text-sm mt-1">Hand-picked approved listings from our sellers</p></div>
      <Link href="/listings" className="text-teal-700 font-bold text-sm hover:underline shrink-0">View all →</Link></div>
      {featured === null ? <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-72" />)}</div>
        : featured.length === 0 ? <EmptyState title="No featured listings yet" hint="Approved sellers' featured items will appear here. Browse all listings instead." />
        : <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{featured.map(l => <ListingCard key={l.id} l={l} />)}</div>}
    </section>

    <section className="max-w-7xl mx-auto px-4 mt-16">
      <h2 className="text-2xl sm:text-3xl font-black mb-5">Popular Categories</h2>
      {cats.length === 0 ? <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">{["Electronics", "Furniture", "Vehicles", "Books", "Fashion", "Home Appliances"].map(c => <div key={c} className="bg-white border border-zinc-200 rounded-2xl p-5 text-center"><div className="text-3xl mb-2">{CAT_ICONS[c]}</div><p className="font-bold text-sm">{c}</p></div>)}</div>
        : <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">{cats.map(c => (
          <Link key={c.id} href={`/listings?category=${c.id}`} className="bg-white border border-zinc-200 hover:border-teal-600 hover:shadow-md rounded-2xl p-5 text-center transition">
            {c.image ? <img src={c.image} alt="" className="w-full h-20 object-cover rounded-xl mb-3" /> : <div className="text-3xl mb-2">{CAT_ICONS[c.name] || "🛍️"}</div>}
            <p className="font-bold text-sm">{c.name}</p><p className="text-xs text-zinc-400">{c.listingCount} live listing{c.listingCount === 1 ? "" : "s"}</p></Link>))}</div>}
    </section>

    <section className="max-w-7xl mx-auto px-4 mt-16">
      <h2 className="text-2xl sm:text-3xl font-black text-center">How It Works</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
        {[["1", "👤", "Create an account", "Register as a buyer instantly, or apply to become a seller."], ["2", "🔍", "Browse or list", "Search moderated listings, or list your item for approval."], ["3", "🔒", "Secure transaction", "Pay safely through Stripe Checkout — verified on our server."], ["4", "⭐", "Receive & review", "Get your product, confirm delivery and review the seller."]].map(([n, icon, t, d]) => (
          <div key={n} className="bg-white border border-zinc-200 rounded-2xl p-6 text-center relative">
            <span className="absolute top-3 right-4 text-teal-100 font-black text-3xl">{n}</span><div className="text-4xl mb-3">{icon}</div><h3 className="font-bold">{t}</h3><p className="text-sm text-zinc-500 mt-1">{d}</p></div>))}
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-4 mt-16">
      <h2 className="text-2xl sm:text-3xl font-black text-center mb-8">Why Choose Bechedaw?</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[["🛡️", "Verified Sellers", "Every seller is approved after document review."], ["✅", "Moderated Listings", "Admins approve listings before they go live."], ["💳", "Secure Payments", "Stripe Checkout with server-side verification."], ["💬", "Community Reviews", "Real reviews from delivered orders only."], ["🤖", "AI Shopping Assistant", "Describe what you need and get real matches."]].map(([i, t, d]) => (
          <div key={t} className="bg-teal-800 text-white rounded-2xl p-5"><div className="text-3xl mb-2">{i}</div><h3 className="font-bold">{t}</h3><p className="text-sm text-teal-100/90 mt-1">{d}</p></div>))}
      </div>
    </section>

    {reviews.length > 0 && <section className="max-w-7xl mx-auto px-4 mt-16">
      <h2 className="text-2xl sm:text-3xl font-black mb-6">What buyers say</h2>
      <div className="grid md:grid-cols-3 gap-5">{reviews.map(r => <div key={r.id || r._id} className="bg-white border border-zinc-200 rounded-2xl p-6">
        <p className="text-amber-500">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</p>
        <p className="text-zinc-700 text-sm mt-2">“{r.comment}”</p><p className="text-xs text-zinc-400 mt-3">— {r.reviewer?.name || "Verified buyer"}</p></div>)}</div>
    </section>}

    <section className="max-w-7xl mx-auto px-4 mt-16">
      <div className="bg-gradient-to-r from-teal-800 to-teal-600 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
        <div><h2 className="text-2xl sm:text-3xl font-black">Have something to sell? Beche daw!</h2><p className="text-teal-100 mt-2">Apply in minutes. Once approved, your listings reach buyers across Bangladesh.</p></div>
        <Link href="/become-seller" className="bg-amber-500 hover:bg-amber-600 text-zinc-900 font-extrabold px-7 py-3.5 rounded-2xl shrink-0">Become a Seller</Link>
      </div>
    </section>
  </div>;
}
