"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import ListingForm from "@/components/ListingForm";
import { Spinner, errMsg, useToast } from "@/components/ui";
export default function EditListing({ id }: { id: string }) { const [l, setL] = useState<any>(null); const { push } = useToast();
  useEffect(() => { api<any>(`/listings/${id}`).then(setL).catch(e => push(errMsg(e), false)); }, [id]); // eslint-disable-line
  return <DashboardShell role="seller" title="Edit Listing">{!l ? <Spinner /> : <ListingForm initial={l} listingId={id} />}</DashboardShell>;
}
