"use client";
import { useEffect, useState } from "react";
import { api, fmtBDT } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { Spinner, badge, errMsg, useToast } from "@/components/ui";
export default function Transactions() {
  const [txns, setTxns] = useState<any[] | null>(null); const { push } = useToast();
  useEffect(() => { api<any[]>("/orders/admin/transactions?limit=50").then(setTxns).catch(e => { setTxns([]); push(errMsg(e), false); }); }, []); // eslint-disable-line
  return <DashboardShell role="admin" title="Transactions">
    {txns === null ? <Spinner /> : txns.length === 0 ? <p className="text-zinc-500 text-sm">No transactions yet.</p>
      : <div className="bg-white border border-zinc-200 rounded-2xl overflow-x-auto"><table className="w-full text-sm min-w-[760px]">
        <thead><tr className="text-left text-xs uppercase text-zinc-400 border-b border-zinc-100"><th className="p-4">Transaction</th><th className="p-4">Order</th><th className="p-4">Buyer → Seller</th><th className="p-4">Amount</th><th className="p-4">Method</th><th className="p-4">Status</th></tr></thead>
        <tbody>{txns.map(t => <tr key={t.id} className="border-b border-zinc-50">
          <td className="p-4 font-mono text-xs break-all max-w-[200px]">{t.transactionId}</td>
          <td className="p-4 font-mono text-xs">#{String(t.orderId).slice(-8)}</td>
          <td className="p-4">{t.order?.buyer?.name || "—"} → {t.order?.seller?.name || "—"}</td>
          <td className="p-4 font-bold">{fmtBDT(t.amount)}</td><td className="p-4 capitalize">{t.method}</td><td className="p-4">{badge(t.status)}</td></tr>)}</tbody></table></div>}
  </DashboardShell>;
}
