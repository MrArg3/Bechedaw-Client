"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { OrderTable } from "@/components/OrderViews";
import { EmptyState, Spinner, errMsg, useToast } from "@/components/ui";
export default function Sales() {
  const [orders, setOrders] = useState<any[] | null>(null); const { push } = useToast();
  useEffect(() => { api<any[]>("/orders/sales?page=1&limit=50").then(setOrders).catch(e => { setOrders([]); push(errMsg(e), false); }); }, []); // eslint-disable-line
  return <DashboardShell role="seller" title="My Sales">
    <p className="text-sm text-zinc-500 mb-4">Open an order to mark it as shipped once payment is confirmed.</p>
    {orders === null ? <Spinner /> : orders.length === 0 ? <EmptyState title="No sales yet" hint="When a buyer pays for your listing, the sale appears here." /> : <OrderTable orders={orders} detailBase="/dashboard/user/orders" />}
  </DashboardShell>;
}
