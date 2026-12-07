"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ResetPasswordStep from "@/features/authentication/components/ResetPasswordPage";

function ResetPasswordRoute() {
  const email = useSearchParams().get("email") ?? "";
  return <ResetPasswordStep email={email} />;
}

export default function ResetPassword() {
  return (
    <Suspense fallback={<p className="p-8 text-center text-[var(--hype-muted)]">Loading reset details...</p>}>
      <ResetPasswordRoute />
    </Suspense>
  );
}
