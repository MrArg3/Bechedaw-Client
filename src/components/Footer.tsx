"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useToast } from "./ui";
export default function Footer() {
  const [email, setEmail] = useState(""); const { push } = useToast();
  const [year, setYear] = useState(2026);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return <footer className="bg-zinc-950 text-zinc-300 mt-16">
    <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-4">
      <div><div className="flex items-center gap-2 mb-3">
        <Image src="/logo.png" alt="Bechedaw logo" width={36} height={36} className="w-9 h-9 rounded-xl object-cover" />
        <span className="font-black text-white text-lg">Bechedaw<span className="text-amber-500">.com</span></span></div>
        <p className="text-sm text-zinc-400">Bangladesh&apos;s community buy &amp; sell marketplace. Verified sellers, moderated listings and secure payments.</p>
        <div className="flex gap-2 mt-4">
          {[["f", "Facebook"], ["in", "LinkedIn"], ["X", "X"], ["yt", "YouTube"]].map(([s, l]) => <a key={l} href="#" aria-label={l} onClick={e => e.preventDefault()} className="w-9 h-9 rounded-full bg-zinc-800 grid place-items-center text-sm font-bold hover:bg-teal-600">{s}</a>)}
        </div></div>
      <div><h4 className="text-white font-bold mb-3">Quick Links</h4><ul className="space-y-2 text-sm">
        <li><Link href="/listings" className="hover:text-amber-400">Browse Listings</Link></li><li><Link href="/categories" className="hover:text-amber-400">Categories</Link></li>
        <li><Link href="/become-seller" className="hover:text-amber-400">Become a Seller</Link></li><li><Link href="/register" className="hover:text-amber-400">Create Account</Link></li></ul></div>
      <div><h4 className="text-white font-bold mb-3">Company</h4><ul className="space-y-2 text-sm">
        <li><Link href="/about" className="hover:text-amber-400">About Us</Link></li><li><Link href="/contact" className="hover:text-amber-400">Contact</Link></li>
        <li><Link href="/about" className="hover:text-amber-400">Terms &amp; Conditions</Link></li><li><Link href="/about" className="hover:text-amber-400">Privacy Policy</Link></li></ul>
        <p className="text-sm mt-4 text-zinc-400">Dhaka, Bangladesh<br />hello@bechedaw.com<br />+880 1700-000000</p></div>
      <div><h4 className="text-white font-bold mb-3">Stay in the loop</h4>
        <p className="text-sm text-zinc-400 mb-3">New listings and seller tips, once a week.</p>
        <form onSubmit={e => { e.preventDefault(); if (email.includes("@")) { push("Subscribed! Welcome to Bechedaw updates."); setEmail(""); } else push("Please enter a valid email", false); }} className="flex">
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" className="flex-1 bg-zinc-900 border border-zinc-700 rounded-l-xl px-3 py-2.5 text-sm text-white focus:outline-none" />
          <button className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-4 rounded-r-xl text-sm">Join</button></form></div>
    </div>
    <div className="border-t border-zinc-800 py-4 text-center text-xs text-zinc-500">© {year} Bechedaw.com — Community Buy &amp; Sell Marketplace. All rights reserved.</div>
  </footer>;
}
