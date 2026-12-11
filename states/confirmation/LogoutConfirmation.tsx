"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function LogoutConfirmation({
  onConfirm,
}: {
  onConfirm?: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <button
            type="button"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-sm border border-[var(--hype-pink)]/20 bg-[var(--hype-soft)] px-3 py-2 text-xs font-medium text-[var(--hype-pink2)] hover:border-[var(--hype-pink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hype-pink)]"
          />
        }
      >
        <LogOut size={16} aria-hidden="true" /> Log out
      </AlertDialogTrigger>
      <AlertDialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden rounded-2xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-[var(--hype-text)] shadow-2xl sm:p-8 data-[size=default]:sm:max-w-lg">
        <AlertDialogHeader className="place-items-center gap-0 text-center sm:group-data-[size=default]/alert-dialog-content:place-items-center sm:group-data-[size=default]/alert-dialog-content:text-center">
          <div
            className="mb-5 flex h-28 w-28 items-center justify-center rounded-full bg-red-500/10"
            aria-hidden="true"
          >
            <svg viewBox="0 0 96 96" fill="none" className="h-24 w-24">
              <circle cx="48" cy="48" r="38" fill="var(--hype-surface)" />
              <path
                d="M49 27H36a5 5 0 0 0-5 5v32a5 5 0 0 0 5 5h13"
                stroke="#dc2626"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M43 48h26m-9-9 9 9-9 9"
                stroke="#dc2626"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <AlertDialogTitle className="text-xl font-semibold tracking-tight sm:text-2xl">
            Log out?
          </AlertDialogTitle>
          <AlertDialogDescription className="mt-3 max-w-sm text-sm leading-6 text-[var(--hype-muted)]">
            Are you sure you want to log out? You&apos;ll need to sign back in
            to access your account.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="mx-0 mb-0 mt-7 flex-col-reverse gap-3 border-0 bg-transparent p-0 sm:flex-row">
          <AlertDialogCancel
            type="button"
            className="h-11 w-full border-[var(--hype-pink)] bg-[var(--hype-surface)] px-5 text-sm font-semibold text-[var(--hype-muted)] hover:bg-[var(--hype-surface2)] hover:text-[var(--hype-text)] sm:flex-1"
          >
            Stay signed in
          </AlertDialogCancel>
          <AlertDialogAction
            type="button"
            disabled={!onConfirm}
            className="h-11 w-full bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)] sm:flex-1"
            onClick={() => {
              setOpen(false);
              onConfirm?.();
            }}
          >
            Log out
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
