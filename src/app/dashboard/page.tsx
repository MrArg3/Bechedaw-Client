"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, dashboardPath } from "@/lib/auth";
import { Spinner } from "@/components/ui";
export default function DashboardIndex() {
  const { user, loading } = useAuth(); const router = useRouter();
  useEffect(() => { if (!loading) router.replace(user ? dashboardPath(user) : "/login"); }, [user, loading, router]);
  return <Spinner label="Opening your dashboard…" />;
}
