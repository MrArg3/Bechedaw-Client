"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import { OrderTable } from "@/components/OrderViews";
import { EmptyState, Spinner, errMsg, useToast } from "@/components/ui";

export default function MyOrders() {
  const [orders, setOrders] = useState<any[] | null>(null); const { push } = useToast();
  useEffect(() => { api<any[]>("/orders/my?page=1&limit=50").then(setOrders).catch(e => { setOrders([]); push(errMsg(e), false); }); }, []); // eslint-disable-line
  return <DashboardShell role="user" title="My Orders">
    {orders === null ? <Spinner /> : orders.length === 0 ? <EmptyState title="No orders yet" hint="When you buy something, it will appear here." /> : <OrderTable orders={orders} detailBase="/dashboard/user/orders" />}
  </DashboardShell>;
}
