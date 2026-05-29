import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ROUTE_PATHS } from "@/lib/index";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";

// Initialize the TanStack Query client for state management and data fetching
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

/**
 * Root App Component
 * Sets up the global providers (Query, Tooltip, Toast) and defines the routing structure.
 * The entire application is wrapped in a Layout component to provide consistent
 * navigation and branding (including the WhatsApp sticky button).
 */
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              {/* Primary Landing Page Route */}
              <Route path={ROUTE_PATHS.HOME} element={<Home />} />

              {/* 
                Catch-all route for any undefined paths. 
                Since this is a high-conversion landing page for Airteknics, 
                we redirect unknown routes back to the main sales funnel (Home).
              */}
              <Route path="*" element={<Home />} />
            </Routes>
          </Layout>
        </BrowserRouter>
        
        {/* Feedback components for form submissions and user interactions */}
        <Toaster />
        <Sonner position="top-right" />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
