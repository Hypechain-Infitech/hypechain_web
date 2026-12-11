"use client";

import ApplicationCrashPage from "@/states/errors/applicationcrash";

export default function ErrorBoundary({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return <ApplicationCrashPage onRetry={retry} />;
}
