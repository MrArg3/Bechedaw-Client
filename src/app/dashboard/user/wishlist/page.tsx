"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import DashboardShell from "@/components/DashboardShell";
import ListingCard, { type Listing } from "@/components/ListingCard";
import { EmptyState, Spinner, errMsg, useToast } from "@/components/ui";
export default function WishlistPage() {
  const [items, setItems] = useState<Listing[] | null>(null); const { push } = useToast();
  useEffect(() => { api<Listing[]>("/users/wishlist").then(setItems).catch(e => { setItems([]); push(errMsg(e), false); }); }, []); // eslint-disable-line
  return <DashboardShell role="user" title="My Wishlist">
    {items === null ? <Spinner /> : items.length === 0 ? <EmptyState title="Your wishlist is empty" hint="Tap the heart on any listing to save it here." />
      : <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">{items.map(l => <ListingCard key={l.id} l={l} />)}</div>}
  </DashboardShell>;
}
