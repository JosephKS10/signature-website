import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useScreen } from "../hooks";

const NAV_LINKS = [
  { label: "About", to: "/#about" },
  { label: "Services", to: "/#services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

function Hamburger({ open, onClick }) {
  return (
    <button onClick={onClick} aria-label="Menu" className="relative z-[200] flex flex-col gap-[5px] p-2.5 bg-transparent border-none cursor-pointer">
      <motion.span animate={{ y: open ? 6.5 : 0, rotate: open ? 45 : 0 }} transition={{ duration: 0.3 }} className="block w-[22px] h-[1.5px] bg-sig-neutral-100 rounded-sm" />
      <motion.span animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.2 }} className="block w-[22px] h-[1.5px] bg-sig-neutral-100 rounded-sm" />
      <motion.span animate={{ y: open ? -6.5 : 0, rotate: open ? -45 : 0 }} transition={{ duration: 0.3 }} className="block w-[22px] h-[1.5px] bg-sig-neutral-100 rounded-sm" />
    </button>
  );
}

export default function Navbar() {
  const { mobile, tablet } = useScreen();
  const compact = mobile || tablet;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled || menuOpen ? "bg-sig-neutral-950/95 backdrop-blur-xl border-b border-sig-neutral-800" : "bg-transparent"
      } ${compact ? "px-5" : "px-[max(2rem,5vw)]"}`}>
        <div className={`max-w-[1200px] mx-auto flex items-center justify-between ${compact ? "h-[60px]" : "h-[72px]"}`}>
          <Link to="/" className="flex items-baseline gap-1.5 no-underline">
            <span className="font-[var(--font-display)] text-sig-green-500 font-bold italic" style={{ fontSize: compact ? 20 : 22 }}>Signature</span>
            {!mobile && <span className="text-[9px] text-sig-neutral-500 tracking-[2.5px] uppercase">Interiors</span>}
          </Link>

          {compact ? (
            <Hamburger open={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
          ) : (
            <div className="flex items-center gap-8">
              {NAV_LINKS.map(({ label, to }) => (
                <Link key={label} to={to} className="text-sig-neutral-300 text-[13px] no-underline tracking-[1.2px] uppercase hover:text-sig-gold-500 transition-colors duration-300">{label}</Link>
              ))}
              <Link to="/contact">
                <button className="bg-sig-gold-600 text-sig-neutral-900 border-none px-6 py-2.5 rounded text-xs font-semibold tracking-[1.5px] uppercase cursor-pointer hover:bg-sig-gold-500 hover:-translate-y-px transition-all duration-300">Get Quote</button>
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Mobile fullscreen drawer */}
      <AnimatePresence>
        {compact && menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[99] bg-sig-neutral-950/[0.98] backdrop-blur-3xl flex flex-col items-center justify-center"
          >
            {NAV_LINKS.map(({ label, to }, i) => (
              <motion.div key={label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ delay: 0.05 + i * 0.08, duration: 0.4 }}
              >
                <Link to={to} onClick={() => setMenuOpen(false)}
                  className="block text-sig-neutral-100 text-[28px] no-underline tracking-[4px] uppercase font-[var(--font-display)] font-normal py-5 hover:text-sig-gold-500 transition-colors"
                >{label}</Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
            >
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                <button className="mt-8 bg-sig-gold-600 text-sig-neutral-900 border-none px-12 py-4 rounded text-sm font-semibold tracking-[2px] uppercase cursor-pointer">Get Quote</button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="absolute bottom-10 flex gap-6"
            >
              {["Facebook", "Instagram", "WhatsApp"].map((s) => (
                <span key={s} className="text-xs text-sig-neutral-500 tracking-wider uppercase">{s}</span>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
