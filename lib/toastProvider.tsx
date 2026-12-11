"use client";

import { Toaster } from "sonner";

export function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      duration={4000}
      theme="system"
    />
  );
}

// Notification types
// Type	Example
// Success	Product created successfully.
// Error	Failed to update your profile.
// Warning	Your campaign budget is running low.
// Info	Your changes are being processed.
// Loading	Publishing your campaign...