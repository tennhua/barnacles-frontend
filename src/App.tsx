import { lazy, Suspense, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { ElectricEffectProvider } from "./hooks/useElectricEffect";
import { BarnaclesLoadingAnimation } from "./components/BarnaclesLoadingAnimation";
import NotFound from "./pages/NotFound";
import CardScrollAnimation from "./pages/CardScrollAnimation";
import BarnaclesHomePage from "./pages/BarnaclesHomePage";

// Lazy load ALL pages to reduce initial bundle size
const Index = lazy(() => import("./pages/Index"));

// Lazy load heavy pages to reduce initial bundle size
const IdeasList = lazy(() => import("./pages/IdeasList"));
const IdeaDetail = lazy(() => import("./pages/IdeaDetail"));
const IdeaUpload = lazy(() => import("./pages/IdeaUpload"));
const Tags = lazy(() => import("./pages/Tags"));
const Galaxy = lazy(() => import("./pages/Galaxy"));

const queryClient = new QueryClient();

function AppContent() {
  const location = useLocation();
  const isGalaxyPage = location.pathname === '/galaxy';
  const [showIntro, setShowIntro] = useState(() => {
    // Check if we've already shown the intro in this session
    return !sessionStorage.getItem('barnacles_intro_shown');
  });

  const handleIntroComplete = () => {
    setShowIntro(false);
    sessionStorage.setItem('barnacles_intro_shown', 'true');
  };

  return (
    <>
      {showIntro && <BarnaclesLoadingAnimation onComplete={handleIntroComplete} />}
      {!isGalaxyPage && <Header />}
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen bg-background"><div className="animate-pulse text-muted-foreground">Loading...</div></div>}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/home" element={<BarnaclesHomePage />} />
          <Route path="/ideas" element={<IdeasList />} />
          <Route path="/ideas/:id" element={<IdeaDetail />} />
          <Route path="/upload" element={<IdeaUpload />} />
          <Route path="/tags" element={<Tags />} />
          <Route path="/galaxy" element={<Galaxy />} />
          <Route path="/animation" element={<CardScrollAnimation />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ElectricEffectProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true
          }}
        >
          <AppContent />
        </BrowserRouter>
      </ElectricEffectProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
