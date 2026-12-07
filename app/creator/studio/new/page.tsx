"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import NewSubmissionPage from "@/features/creator/pages/NewSubmissionPage";

function NewSubmissionContent() {
  const submissionId = useSearchParams().get("submission") ?? undefined;
  return <NewSubmissionPage submissionId={submissionId} />;
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <p className="p-8 text-sm text-[var(--hype-muted)]">
          Loading submission...
        </p>
      }
    >
      <NewSubmissionContent />
    </Suspense>
  );
}
