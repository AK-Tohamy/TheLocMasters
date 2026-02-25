import React, { useEffect, useState, useMemo, Suspense, lazy } from "react";
import { motion } from "motion/react";
import { ParticleBackground } from "./components/ParticleBackground";
import { ScrollProgress } from "./components/ScrollProgress";
import { CursorFollower } from "./components/CursorFollower";
import { GlassNavbar } from "./components/GlassNavbar";
import { Footer } from "./components/Footer";
import { ErrorBoundary } from "./components/ErrorBoundary";

// Lazy load page components for code splitting
const HomePage = lazy(() => import("./pages/HomePage").then(m => ({ default: m.HomePage })));
const AboutPage = lazy(() => import("./pages/AboutPage").then(m => ({ default: m.AboutPage })));
const WhyUsPage = lazy(() => import("./pages/WhyUsPage").then(m => ({ default: m.WhyUsPage })));
const ServicesPage = lazy(() => import("./pages/ServicesPage").then(m => ({ default: m.ServicesPage })));
const LanguagesPage = lazy(() => import("./pages/LanguagesPage").then(m => ({ default: m.LanguagesPage })));
const IndustryPage = lazy(() => import("./pages/IndustryPage").then(m => ({ default: m.IndustryPage })));
const ContactPage = lazy(() => import("./pages/ContactPage").then(m => ({ default: m.ContactPage })));

// Loading fallback component
const PageLoader = React.memo(() => (
  <div className="min-h-screen flex items-center justify-center bg-[#0B0B0C]">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className="w-12 h-12 border-4 border-[#00F5FF] border-t-transparent rounded-full"
    />
  </div>
));
PageLoader.displayName = "PageLoader";

const validPaths = [
  "/",
  "/about",
  "/why-us",
  "/services",
  "/languages",
  "/industry",
  "/contact",
] as const;

type AppPath = (typeof validPaths)[number];

function getInitialPath(): AppPath {
  if (typeof window === "undefined") {
    return "/";
  }
  const current = window.location.pathname as AppPath;
  return validPaths.includes(current) ? current : "/";
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<AppPath>(getInitialPath);
  const [enableInteractiveEffects, setEnableInteractiveEffects] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    // Apply font family to body
    document.body.style.fontFamily = "'Inter', 'Plus Jakarta Sans', sans-serif";

    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = "smooth";

    // Enable heavy visual effects only on desktop and when motion is allowed
    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const isDesktop = window.innerWidth >= 1024;
    setEnableInteractiveEffects(!prefersReducedMotion && isDesktop);

    const handlePopState = () => {
      if (typeof window === "undefined") return;
      const nextPath = window.location.pathname as AppPath;
      setCurrentPath(validPaths.includes(nextPath) ? nextPath : "/");
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      document.documentElement.style.scrollBehavior = "auto";
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const handleNavigate = (path: AppPath) => {
    if (typeof window !== "undefined" && window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setCurrentPath(path);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderPage = useMemo(() => {
    switch (currentPath) {
      case "/about":
        return <AboutPage />;
      case "/why-us":
        return <WhyUsPage />;
      case "/services":
        return <ServicesPage />;
      case "/languages":
        return <LanguagesPage />;
      case "/industry":
        return <IndustryPage />;
      case "/contact":
        return <ContactPage />;
      case "/":
      default:
        return <HomePage />;
    }
  }, [currentPath]);

  return (
    <ErrorBoundary>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-[#0B0B0C] text-white overflow-x-hidden"
      >
        {/* Interactive Elements */}
        {enableInteractiveEffects && <ParticleBackground />}
        <ScrollProgress />
        {enableInteractiveEffects && <CursorFollower />}
        
        {/* Navigation */}
        <GlassNavbar
          currentPath={currentPath}
          onNavigate={(path) => handleNavigate(path as AppPath)}
        />

        {/* Main Content */}
        <main className="pt-24 md:pt-28">
          <Suspense fallback={<PageLoader />}>
            {renderPage}
          </Suspense>
        </main>

        {/* Footer */}
        <Footer />
      </motion.div>
    </ErrorBoundary>
  );
}