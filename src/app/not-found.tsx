import Link from "next/link";
export default function NotFound() {
  return <div className="max-w-lg mx-auto px-4 py-20 text-center">
    <p className="text-7xl font-black text-teal-700">404</p><h1 className="text-2xl font-black mt-3">Page not found</h1>
    <p className="text-zinc-500 mt-2">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
    <Link href="/" className="inline-block mt-6 bg-teal-700 text-white font-bold px-6 py-3 rounded-xl">Back to Home</Link>
  </div>;
}
