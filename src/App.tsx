import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import Index from "./pages/Index.tsx";
import ContactPage from "./pages/Contact.tsx";
import SentinelPage from "./pages/Sentinel.tsx";
import ReportsPage from "./pages/Reports.tsx";
import BenchmarkingPage from "./pages/Benchmarking.tsx";
import SolutionsPage from "./pages/Solutions.tsx";
import BlogPage from "./pages/Blog.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Index />} />
          <Route path="/sentinel" element={<SentinelPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/benchmarking" element={<BenchmarkingPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppHeader />
        <AnimatedRoutes />
        <Footer />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
