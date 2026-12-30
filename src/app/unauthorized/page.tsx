import Link from "next/link";
export default function Unauthorized() {
  return <div className="max-w-lg mx-auto px-4 py-20 text-center">
    <div className="text-6xl mb-4">🔒</div><h1 className="text-3xl font-black">Unauthorized Access</h1>
    <p className="text-zinc-500 mt-2">You don&apos;t have permission to view this page. If you think this is a mistake, log in with the right account.</p>
    <div className="flex gap-3 justify-center mt-6"><Link href="/login" className="bg-teal-700 text-white font-bold px-6 py-3 rounded-xl">Go to Login</Link><Link href="/" className="border border-zinc-300 font-bold px-6 py-3 rounded-xl">Home</Link></div>
  </div>;
}
