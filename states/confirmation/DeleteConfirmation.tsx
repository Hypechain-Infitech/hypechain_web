"use client";

import { useState } from "react";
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

type DeleteConfirmationProps = {
  title: string;
  description: string;
  onConfirm: () => void;
  triggerLabel?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  triggerClassName?: string;
  disabled?: boolean;
  confirmDisabled?: boolean;
};

export default function DeleteConfirmation({
  title,
  description,
  onConfirm,
  triggerLabel = "Delete",
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  triggerClassName,
  disabled = false,
  confirmDisabled = false,
}: DeleteConfirmationProps) {
  const [open, setOpen] = useState(false);

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <button
            type="button"
            className={triggerClassName}
            disabled={disabled}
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
            <svg viewBox="0 0 96 96" fill="none" className="h-24 w-24">
              <circle cx="48" cy="48" r="38" fill="var(--hype-surface)" />
              <path
                d="M33 35h30l-2.5 29a5 5 0 0 1-5 4.5h-15a5 5 0 0 1-5-4.5L33 35Z"
                fill="rgba(239, 68, 68, 0.1)"
                stroke="#dc2626"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M29.5 30.5h37M41 30v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M43 42v17M53 42v17"
                stroke="#dc2626"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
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
            className="h-11 w-full border-[var(--hype-line)] bg-[var(--hype-surface)] px-5 text-sm font-semibold text-[var(--hype-muted)] hover:border-[var(--hype-pink)] hover:bg-[var(--hype-surface2)] hover:text-[var(--hype-text)] focus-visible:ring-[var(--hype-pink)] sm:flex-1"
          >
            {cancelLabel}
          </AlertDialogCancel>
          <AlertDialogAction
            type="button"
            disabled={confirmDisabled}
            className="h-11 w-full bg-red-600 px-5 text-sm font-semibold text-white hover:bg-red-700 focus-visible:ring-red-500 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-1"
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
