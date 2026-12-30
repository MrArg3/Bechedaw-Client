"use client";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import SellerApplicationForm from "@/components/SellerApplicationForm";
export default function BecomeSeller() {
  const { user, loading } = useAuth();
  return <div className="max-w-3xl mx-auto px-4 py-12">
    <h1 className="text-3xl font-black">Become a Seller</h1>
    <p className="text-zinc-500 mt-2">Sell your pre-loved items to buyers across Bangladesh. Approval takes a document check by our admin team.</p>
    <div className="grid sm:grid-cols-3 gap-4 my-8">
      {[["1", "Apply", "Tell us about your business and upload your NID/document."], ["2", "Get approved", "Admin reviews your application (check notifications)."], ["3", "List & earn", "Create listings, get paid via Stripe, ship the item."]].map(([n, t, d]) => (
        <div key={n} className="bg-white border border-zinc-200 rounded-2xl p-5"><span className="w-8 h-8 rounded-full bg-teal-700 text-white grid place-items-center font-black">{n}</span><h3 className="font-bold mt-3">{t}</h3><p className="text-sm text-zinc-500 mt-1">{d}</p></div>))}
    </div>
    {loading ? <p className="text-zinc-500">Loading…</p> : !user
      ? <div className="bg-white border border-zinc-200 rounded-2xl p-8 text-center"><p className="font-semibold">You need an account to apply.</p>
        <div className="flex gap-3 justify-center mt-4"><Link href="/register" className="bg-teal-700 text-white font-bold px-5 py-2.5 rounded-xl">Register as seller</Link><Link href="/login" className="border border-zinc-300 font-bold px-5 py-2.5 rounded-xl">Login</Link></div></div>
      : <SellerApplicationForm />}
  </div>;
}
