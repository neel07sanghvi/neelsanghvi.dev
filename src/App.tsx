import { lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";

// Secondary routes are split out of the main bundle
const WorkDetail = lazy(() => import("./pages/WorkDetail"));
const NotFound = lazy(() => import("./pages/NotFound"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));

const App = () => (
  // Honour the OS "reduce motion" setting for every framer-motion animation
  <MotionConfig reducedMotion="user">
    <Toaster />
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/work/:slug" element={<WorkDetail />} />
          <Route path="/work/instead/:study" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </MotionConfig>
);

export default App;
