import Link from "next/link";
export default function About() {
  return <div className="max-w-4xl mx-auto px-4 py-12">
    <h1 className="text-4xl font-black">About Bechedaw.com</h1>
    <p className="mt-4 text-zinc-600 leading-relaxed">Bechedaw.com is a community buy &amp; sell marketplace for Bangladesh. “Beche daw” means “sell it” — and that&apos;s exactly what we help you do safely: turn pre-loved phones, furniture, vehicles, books and appliances into cash, while buyers find quality second-hand products from verified sellers.</p>
    <div className="grid sm:grid-cols-3 gap-4 mt-8">
      {[["🛡️", "Trust first", "Sellers are document-verified and every listing is moderated by an admin before it goes live."], ["💳", "Secure payments", "Pay by Stripe Checkout. We verify payment on our server — never from the browser alone — before telling the seller to ship."], ["⭐", "Real reviews", "Only buyers with delivered orders can review, so ratings reflect real transactions."]].map(([i, t, d]) => (
        <div key={t} className="bg-white border border-zinc-200 rounded-2xl p-6"><div className="text-3xl mb-2">{i}</div><h3 className="font-bold">{t}</h3><p className="text-sm text-zinc-500 mt-1">{d}</p></div>))}
    </div>
    <h2 className="text-2xl font-black mt-10">Terms &amp; Privacy (summary)</h2>
    <ul className="list-disc pl-6 mt-3 space-y-2 text-zinc-600 text-sm leading-relaxed">
      <li>Listings must accurately describe condition, price and location; misleading listings are removed.</li>
      <li>Sellers ship promptly after payment confirmation; buyers confirm delivery before reviewing.</li>
      <li>We never expose seller documents or payment credentials, and passwords are stored only as secure hashes.</li>
      <li>Accounts that misuse the platform may be suspended by administrators.</li>
    </ul>
    <Link href="/listings" className="inline-block mt-8 bg-teal-700 hover:bg-teal-800 text-white font-bold px-6 py-3 rounded-xl">Start browsing →</Link>
  </div>;
}
