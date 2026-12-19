import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import "./src/theme/global.css"; // NativeWind picks up Tailwind classes via this

import { loadDemo } from "./src/api/client";
import { startDemo } from "./src/data/demo";
import LoadingState from "./src/components/LoadingState";
import ErrorState from "./src/components/ErrorState";
import RootNavigator from "./src/navigation/RootNavigator";
import ErrorBoundary from "./src/components/ErrorBoundary";

// One shared cache for every mock-data read in the app (see
// src/data/queries.ts) — replaces the old per-screen useRefreshOnFocus
// workaround with real query caching + explicit invalidation.
// staleTime: Infinity because this mock layer never changes data on its
// own (no background sync, no other client writing to it) — every actual
// change goes through an invalidate() call at the mutation site, so
// there's nothing for a background staleness timer to catch that
// invalidation wouldn't already catch first.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

function DemoApp() {
  const snapshot = useQuery({
    queryKey: ["demo"],
    queryFn: async () => startDemo(await loadDemo()),
    refetchOnMount: false,
  });
  if (snapshot.isError) return <ErrorState onRetry={() => snapshot.refetch()} />;
  if (snapshot.isPending) return <LoadingState />;
  return <RootNavigator />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        {/* Was a real gap: nothing caught a render-time throw anywhere in
            the tree, so any uncaught error white-screened the whole app.
            See ErrorBoundary's own comment for what "Try again" does and
            doesn't reset. */}
        <ErrorBoundary>
          <DemoApp />
        </ErrorBoundary>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
