"use client";

import { ReactNode } from "react";
import QueryProvider from "@/lib/queryProvider";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ToasterProvider } from "@/lib/toastProvider";
import { TooltipProvider } from "@/components/ui/tooltip";
import ThemeProvider from "@/lib/themeProvider";

interface AppProvidersProps {
  children: ReactNode;
}

export default function AppProviders({
  children,
}: AppProvidersProps) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <TooltipProvider>{children}</TooltipProvider>

        {process.env.NODE_ENV === "development" && (
          <ReactQueryDevtools initialIsOpen={false} />
        )}

        <ToasterProvider />
      </QueryProvider>
    </ThemeProvider>
  );
}