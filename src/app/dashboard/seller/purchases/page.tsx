"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { OrderTable } from "@/components/OrderViews";
import { EmptyState, Spinner, errMsg, useToast } from "@/components/ui";
export default function Purchases() {
  const [orders, setOrders] = useState<any[] | null>(null); const { push } = useToast();
  useEffect(() => { api<any[]>("/orders/my?page=1&limit=50").then(setOrders).catch(e => { setOrders([]); push(errMsg(e), false); }); }, []); // eslint-disable-line
  return <DashboardShell role="seller" title="My Purchases">
    {orders === null ? <Spinner /> : orders.length === 0 ? <EmptyState title="No purchases yet" hint="Sellers can buy like any other user — browse listings to start." /> : <OrderTable orders={orders} detailBase="/dashboard/user/orders" />}
  </DashboardShell>;
}
