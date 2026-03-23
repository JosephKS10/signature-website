import { BrowserRouter, Routes, Route, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ServicePage from "./pages/ServicePage";
import ContactPage from "./pages/ContactPage";
import ProjectsPage from "./pages/ProjectsPage";

/* Scroll to top on route change, handle hash links */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 600);
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/* ─── Page transition variants ─── */
const pageVariants = {
  initial: { opacity: 0 },
  enter: { opacity: 1, transition: { duration: 0.5, delay: 0.3, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
};

const curtainVariants = {
  initial: { scaleX: 0 },
  enter: { scaleX: [0, 1, 1, 0], transition: { duration: 0.9, times: [0, 0.4, 0.6, 1], ease: [0.4, 0, 0.2, 1] } },
};

/* Animated page wrapper — curtain wipe + fade */
function AnimatedPage({ children }) {
  const location = useLocation();
  return (
    <div className="relative">
      {/* Green curtain wipe */}
      <motion.div
        key={location.pathname + "-curtain"}
        variants={curtainVariants}
        initial="initial"
        animate="enter"
        className="fixed inset-0 z-[90] bg-sig-green-600 origin-left pointer-events-none"
      />
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* Layout wrapper */
function Layout() {
  const location = useLocation();
  return (
    <>
      <Navbar />
      <main>
        <AnimatePresence mode="wait">
          <AnimatedPage key={location.pathname}>
            <Outlet />
          </AnimatedPage>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
