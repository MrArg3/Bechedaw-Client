"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth, dashboardPath } from "@/lib/auth";
import { btnPrimary, errMsg, inputCls, labelCls, useToast } from "@/components/ui";

function Form() {
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [busy, setBusy] = useState(false);
  const { login } = useAuth(); const router = useRouter(); const { push } = useToast(); const sp = useSearchParams();
  const submit = async (e: React.FormEvent) => { e.preventDefault(); setBusy(true);
    try { const u = await login(email, password); push(`Welcome back, ${u.name}!`); router.push(sp.get("next") || dashboardPath(u)); }
    catch (err) { push(errMsg(err), false); } finally { setBusy(false); } };
  return <div className="max-w-md mx-auto px-4 py-14">
    <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
      <h1 className="text-2xl font-black text-center">Welcome back</h1><p className="text-center text-sm text-zinc-500 mt-1">Login to your Bechedaw account</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <div><label className={labelCls}>Email</label><input className={inputCls} type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></div>
        <div><label className={labelCls}>Password</label><input className={inputCls} type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" /></div>
        <button disabled={busy} className={btnPrimary + " w-full"}>{busy ? "Logging in…" : "Login"}</button>
      </form>
      <p className="text-sm text-center mt-5 text-zinc-500">New here? <Link href="/register" className="text-teal-700 font-bold">Create an account</Link></p>

      {/* <div className="mt-6 bg-zinc-50 border border-zinc-200 rounded-xl p-3 text-xs text-zinc-500">Demo accounts (password <b>Test123</b>): admin@bechedaw.test · buyer@bechedaw.test · seller@bechedaw.test — run <code>npm run seed</code> in <code>app/</code> first.</div> */}
    </div></div>;
}
export default function LoginPage() { return <Suspense><Form /></Suspense>; }
