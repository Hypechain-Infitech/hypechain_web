"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import VerifyEmailPage from "@/features/authentication/components/VerifyEmailPage";

function VerifyEmailRoute() {
  const params = useSearchParams();
  const email = params.get("email") ?? "";
  const roleParam = params.get("role");
  const role = roleParam === "brand" || roleParam === "creator" ? roleParam : null;
  return <VerifyEmailPage email={email} role={role} />;
}

export default function VerifyEmail() {
  return <Suspense fallback={<p className="p-8 text-center text-[var(--hype-muted)]">Loading verification details...</p>}><VerifyEmailRoute /></Suspense>;
}
