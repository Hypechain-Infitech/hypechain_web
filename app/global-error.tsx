"use client";

import "./globals.css";
import ApplicationCrashPage from "@/states/errors/applicationcrash";

export default function GlobalError({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <ApplicationCrashPage onRetry={retry} />
      </body>
    </html>
  );
}
