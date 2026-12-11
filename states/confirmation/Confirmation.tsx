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

type CreateSaveConfirmationProps = {
  title: string;
  description: string;
  onConfirm: () => void;
  triggerLabel: string;
  confirmLabel?: string;
  cancelLabel?: string;
  triggerClassName?: string;
  disabled?: boolean;
  confirmDisabled?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  hideTrigger?: boolean;
};

export default function Confirmation({
  title,
  description,
  onConfirm,
  triggerLabel,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  triggerClassName,
  disabled = false,
  confirmDisabled = false,
  open: controlledOpen,
  onOpenChange,
  hideTrigger = false,
}: CreateSaveConfirmationProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  function setOpen(value: boolean) {
    if (controlledOpen === undefined) setInternalOpen(value);
    onOpenChange?.(value);
  }
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      {!hideTrigger && <AlertDialogTrigger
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
      </AlertDialogTrigger>}
      <AlertDialogContent className="w-[calc(100%-2rem)] gap-0 overflow-hidden rounded-2xl border border-[var(--hype-line)] bg-[var(--hype-surface)] p-6 text-[var(--hype-text)] shadow-2xl sm:p-8 data-[size=default]:sm:max-w-lg">
        <AlertDialogHeader className="place-items-center gap-0 text-center sm:group-data-[size=default]/alert-dialog-content:place-items-center sm:group-data-[size=default]/alert-dialog-content:text-center">
          <div
            className="mb-5 flex h-28 w-28 items-center justify-center"
            aria-hidden="true"
          >
            <svg viewBox="0 0 96 96" fill="none" className="h-24 w-24">
              <path
                d="M70 24a33 33 0 1 0 8 17"
                stroke="#58c91c"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M28 45c7 4 13 10 18 18 9-17 22-29 38-38-17 6-30 15-39 27-4-4-9-8-15-11-3-2-6 1-2 4Z"
                fill="#58c91c"
                stroke="#58c91c"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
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
