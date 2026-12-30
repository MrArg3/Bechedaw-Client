import { Suspense } from "react";
import ListingDetail from "./DetailClient";
import { Spinner } from "@/components/ui";

export const instant = false;

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (<Suspense fallback={<Spinner label="Loading…" />}><ListingDetail id={id} /></Suspense>);
}
