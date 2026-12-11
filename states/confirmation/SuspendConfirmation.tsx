"use client";

import { useState, type ReactNode } from "react";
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

type SuspendConfirmationProps = {
  title: string;
  description: string;
  onConfirm: () => void;
  triggerLabel: string;
  confirmLabel?: string;
  cancelLabel?: string;
  triggerClassName?: string;
  disabled?: boolean;
  confirmDisabled?: boolean;
  icon?: ReactNode;
};

export default function SuspendConfirmation({
  title,
  description,
  onConfirm,
  triggerLabel,
  confirmLabel = "Suspend",
  cancelLabel = "Cancel",
  triggerClassName,
  disabled = false,
  confirmDisabled = false,
  icon,
}: SuspendConfirmationProps) {
  const [open, setOpen] = useState(false);
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <button
            type="button"
            disabled={disabled}
            className={
              triggerClassName ??
              "rounded-lg bg-[var(--hype-pink)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)] disabled:opacity-50"
            }
          />
        }
      >
        {triggerLabel}
      </AlertDialogTrigger>
      <AlertDialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden rounded-2xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-[var(--hype-text)] shadow-2xl sm:p-8 data-[size=default]:sm:max-w-lg">
        <AlertDialogHeader className="place-items-center gap-0 text-center sm:group-data-[size=default]/alert-dialog-content:place-items-center sm:group-data-[size=default]/alert-dialog-content:text-center">
          <div
            className="mb-5 flex h-28 w-28 items-center justify-center rounded-full bg-red-500/10"
            aria-hidden="true"
          >
            {icon ?? (
              <svg viewBox="0 0 96 96" fill="none" className="h-24 w-24">
                <circle cx="48" cy="48" r="38" fill="var(--hype-surface)" />
                <circle
                  cx="48"
                  cy="48"
                  r="27"
                  stroke="#dc2626"
                  strokeWidth="2.5"
                />
                <path
                  d="M38 38l20 20M58 38 38 58"
                  stroke="#dc2626"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
          <AlertDialogTitle className="text-xl font-semibold tracking-tight sm:text-2xl">
            {title}
          </AlertDialogTitle>
          <AlertDialogDescription className="mt-3 max-w-sm text-sm leading-6 text-[var(--hype-muted)]">
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="mx-0 mb-0 mt-7 flex-col-reverse gap-3 border-0 bg-transparent p-0 sm:flex-row">
          <AlertDialogCancel
            type="button"
            className="h-11 w-full border-[var(--hype-pink)] bg-[var(--hype-surface)] px-5 text-sm font-semibold text-[var(--hype-muted)] hover:bg-[var(--hype-surface2)] hover:text-[var(--hype-text)] sm:flex-1"
          >
            {cancelLabel}
          </AlertDialogCancel>
          <AlertDialogAction
            type="button"
            disabled={confirmDisabled}
            className="h-11 w-full bg-[var(--hype-pink)] px-5 text-sm font-semibold text-white hover:bg-[var(--hype-pink2)] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-1"
            onClick={() => {
              setOpen(false);
              onConfirm();
            }}
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
