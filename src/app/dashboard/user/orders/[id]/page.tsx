import { Suspense } from "react";
import OrderDetail from "./OrderDetailClient";
import { Spinner } from "@/components/ui";

export const instant = false;

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (<Suspense fallback={<Spinner label="Loading…" />}><OrderDetail id={id} /></Suspense>);
}
