import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BlobBackground } from "./BlobBackground";
import { useEffect, useState } from "react";
import { motion, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

export function Layout() {
  const { scrollYProgress } = useScroll();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const initializeAuth = useAuthStore((state) => state.initialize);

  useEffect(() => {
    initializeAuth();
    
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [initializeAuth]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-brand-500/30 selection:text-brand-900 dark:selection:text-brand-50">
      <ScrollRestoration />
      
      {/* Top Scroll Progress Bar */}
      {!isAdmin && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-brand-500 origin-left z-50"
          style={{ scaleX: scrollYProgress }}
        />
      )}
      
      {!isAdmin && <BlobBackground />}
      {!isAdmin && <Navbar />}
      
      {/* Add padding top to account for fixed navbar */}
      <main className={`flex-grow ${isAdmin ? '' : 'pt-32 pb-16'}`}>
        <Outlet />
      </main>

      {!isAdmin && <Footer />}

      {/* Back to top button */}
      {showBackToTop && !isAdmin && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xl hover:scale-110 transition-transform z-50"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </div>
  );
}
