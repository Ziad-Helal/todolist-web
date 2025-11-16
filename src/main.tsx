import { routerRoutes } from "@/routes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false, refetchOnReconnect: false, notifyOnChangeProps: "all", staleTime: Infinity, retry: false, gcTime: Infinity },
    mutations: { retry: false, gcTime: Infinity },
  },
});

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={routerRoutes} />
  </QueryClientProvider>
  // </StrictMode>,
);
