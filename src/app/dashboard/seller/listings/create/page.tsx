"use client";
import DashboardShell from "@/components/DashboardShell";
import ListingForm from "@/components/ListingForm";
import { useAuth } from "@/lib/auth";
export default function CreateListing() {
  const { user } = useAuth();
  return <DashboardShell role="seller" title="Create Listing">
    {user?.sellerStatus !== "approved"
      ? <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 max-w-2xl"><p className="font-bold text-amber-900">⏳ Seller approval pending</p><p className="text-sm text-amber-800 mt-1">Only approved sellers can create listings. Your application status: <b className="capitalize">{user?.sellerStatus}</b>. Check <a className="underline font-bold" href="/dashboard/seller">your seller dashboard</a>.</p></div>
      : <ListingForm />}
  </DashboardShell>;
}
