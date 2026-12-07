import WebShell from "@/features/web/navigation/WebShell";
import Homepage from "@/features/web/pages/Homepage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient();

export default function Home() {
  return (
    <QueryClientProvider client={queryClient}>
      <WebShell>
        <Homepage />
      </WebShell>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
