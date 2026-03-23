import { useState, useRef, useMemo } from "react";
import { motion, AnimatePresence, useInView as useMotionInView } from "framer-motion";
import { Link } from "react-router-dom";
import { useScreen } from "../hooks";
import BeforeAfter from "../components/BeforeAfter";

/* ─── Animation ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.04, duration: 0.5, ease: [0.4, 0, 0.2, 1] } }),
};

/* ─── FULL PROJECT DATA (from company profile) ─── */
const ALL_PROJECTS = [
  // Ongoing
  { name: "Prestige Gateway", location: "Kakkanad", category: "Residential", status: "ongoing" },
  { name: "Prestige Eden Garden", location: "Kalamassery", category: "Residential", status: "ongoing" },
  { name: "Kannur International Airport", location: "Kannur", category: "Infrastructure", status: "ongoing" },
  { name: "Govt Medical College", location: "Kalamassery", category: "Healthcare", status: "ongoing" },
  { name: "Govt District Hospital", location: "Chengannur", category: "Healthcare", status: "ongoing" },
  { name: "Taurus Mall", location: "Trivandrum", category: "Commercial", status: "ongoing" },
  { name: "Elite Samruddhi", location: "Kazhakkoottam", category: "Residential", status: "ongoing" },
  { name: "Dreams Mall", location: "Kottayam", category: "Commercial", status: "ongoing" },
  { name: "Greha Nakshathra", location: "Kadavanthara", category: "Residential", status: "ongoing" },
  { name: "Noel Cloudwalk", location: "Kundanoor", category: "Residential", status: "ongoing" },
  { name: "Noel Tall Terrace", location: "Edappally", category: "Residential", status: "ongoing" },
  { name: "Noel Fragrance", location: "Vallathol", category: "Residential", status: "ongoing" },
  { name: "Noel Enliva", location: "Thiruvalla", category: "Residential", status: "ongoing" },
  { name: "Lotus Sopanam", location: "Thrippunithura", category: "Residential", status: "ongoing" },
  { name: "Lotus Nandhanam", location: "Thrippunithura", category: "Residential", status: "ongoing" },
  { name: "Skyline Hazel", location: "Kottayam", category: "Residential", status: "ongoing" },
  { name: "Skyline Ozone", location: "Kadavanthara", category: "Residential", status: "ongoing" },
  { name: "Veegaland Spring Bell", location: "Kakkanad", category: "Residential", status: "ongoing" },
  { name: "Anzera Properties", location: "Kakkanad", category: "Residential", status: "ongoing" },
  { name: "Bless Homes", location: "Aluva", category: "Residential", status: "ongoing" },
  { name: "Wipro Infopark", location: "Kochi", category: "Corporate", status: "ongoing" },
  { name: "FACT", location: "Ambalamedu", category: "Industrial", status: "ongoing" },

  // Completed
  { name: "Thiruvalla Medical Mission Hospital", location: "Thiruvalla", category: "Healthcare", status: "completed" },
  { name: "Kannur International Airport", location: "Kannur", category: "Infrastructure", status: "completed" },
  { name: "Chennai Airport Project", location: "Chennai", category: "Infrastructure", status: "completed" },
  { name: "Rajagiri Hospital", location: "Aluva", category: "Healthcare", status: "completed" },
  { name: "K. Chittilappally Square", location: "Kakkanad", category: "Commercial", status: "completed" },
  { name: "Noel Focus Mall", location: "Kakkanad", category: "Commercial", status: "completed" },
  { name: "Malabar Grand Cypress", location: "Kadavanthara", category: "Residential", status: "completed" },
  { name: "Central Excise & Customs Housing", location: "Kaloor", category: "Residential", status: "completed" },
  { name: "Kochi Metro Project", location: "Kochi", category: "Infrastructure", status: "completed" },
  { name: "Heather Homes MLCP", location: "Thampanoor", category: "Commercial", status: "completed" },
  { name: "Alka Skywings", location: "Kakkanad", category: "Residential", status: "completed" },
  { name: "Grand Hyatt Bolgatty", location: "Bolgatty", category: "Hospitality", status: "completed" },
  { name: "Pradhan Mantri Awas Yojana", location: "Vijayawada", category: "Infrastructure", status: "completed" },
  { name: "Pradhan Mantri Awas Yojana", location: "Bhimavaram", category: "Infrastructure", status: "completed" },
  { name: "Nani Memorial Hospital", location: "Kollam", category: "Healthcare", status: "completed" },
  { name: "Favourite Le Royal Apartment", location: "Trivandrum", category: "Residential", status: "completed" },
  { name: "Skyline Grand Terrace", location: "Kozhikode", category: "Residential", status: "completed" },
  { name: "Skyline Blue Vista", location: "Kozhikode", category: "Residential", status: "completed" },
  { name: "Skyline Epic", location: "Kaloor", category: "Residential", status: "completed" },
  { name: "Skyline Marbella", location: "Kollam", category: "Residential", status: "completed" },
  { name: "Skyline Synergy", location: "Cheranellor", category: "Residential", status: "completed" },
  { name: "Skyline Spectra", location: "Kakkanad", category: "Residential", status: "completed" },
  { name: "Skyline 24Crt", location: "Elamakkara", category: "Residential", status: "completed" },
  { name: "Skyline Ivy League", location: "Kakkanad", category: "Residential", status: "completed" },
  { name: "Skyline Legend", location: "Kaloor", category: "Residential", status: "completed" },
  { name: "Skyline Orine", location: "Edapally", category: "Residential", status: "completed" },
  { name: "Skyline Amitty Park", location: "Edapally", category: "Residential", status: "completed" },
  { name: "Noel Earth", location: "Kadavanthara", category: "Residential", status: "completed" },
  { name: "Noel Song", location: "Kadavanthara", category: "Residential", status: "completed" },
  { name: "Noel Octave", location: "Kaloor", category: "Residential", status: "completed" },
  { name: "Noel Ecoden", location: "Kakkanad", category: "Residential", status: "completed" },
  { name: "Veegaland Petunia & Begonia", location: "Kaloor", category: "Residential", status: "completed" },
  { name: "Veegaland Green Clouds", location: "Vazhakkala", category: "Residential", status: "completed" },
  { name: "Veegaland Kings Town", location: "Thrippunithura", category: "Residential", status: "completed" },
  { name: "Veegaland Zinnia", location: "Kakkanad", category: "Residential", status: "completed" },
  { name: "Veegaland Exotica", location: "Edapally", category: "Residential", status: "completed" },
  { name: "Lulu Convention Centre", location: "Bolgatty", category: "Hospitality", status: "completed" },
  { name: "Lulu Convention Centre", location: "Thrissur", category: "Hospitality", status: "completed" },
  { name: "Lulu Marriott Hotel", location: "Edapally", category: "Hospitality", status: "completed" },
  { name: "Lulu Flight Kitchen", location: "Nedumbassery", category: "Hospitality", status: "completed" },
  { name: "Lulu Courtyard", location: "Nedumbassery", category: "Hospitality", status: "completed" },
  { name: "Lulu Shopping Mall", location: "Edapally", category: "Commercial", status: "completed" },
  { name: "Lulu Twenty Fourteen Hotel", location: "Nedumbassery", category: "Hospitality", status: "completed" },
  { name: "Lulu Corporate Office", location: "Edapally", category: "Corporate", status: "completed" },
  { name: "Lulu Covid Centre", location: "Nattika", category: "Healthcare", status: "completed" },
  { name: "Kalyan Sapphire", location: "Kudapanakkunnu", category: "Residential", status: "completed" },
  { name: "Kalyan Centrum", location: "Trivandrum", category: "Residential", status: "completed" },
  { name: "SDF Building CSEZ", location: "Kakkanad", category: "Corporate", status: "completed" },
  { name: "Puravankara Moon Reach", location: "Kakkanad", category: "Residential", status: "completed" },
  { name: "Puravankara Eternity", location: "Athani", category: "Residential", status: "completed" },
  { name: "Puravankara Grandbay", location: "Marine Drive", category: "Residential", status: "completed" },
  { name: "Puravankara Oceana", location: "Marine Drive", category: "Residential", status: "completed" },
  { name: "Puravankara Grand Palm", location: "NH Bypass", category: "Residential", status: "completed" },
  { name: "Infopark Athulya Building", location: "Kochi", category: "Corporate", status: "completed" },
  { name: "Infosys", location: "Kazhakkoottam", category: "Corporate", status: "completed" },
  { name: "Cognizant Infopark Phase 2", location: "Kochi", category: "Corporate", status: "completed" },
  { name: "Kitz", location: "Kalamassery", category: "Industrial", status: "completed" },
  { name: "Mariapps Infopark", location: "Kochi", category: "Corporate", status: "completed" },
  { name: "Mather Berry Woods", location: "Kakkanad", category: "Residential", status: "completed" },
  { name: "Cochin International Airport", location: "Nedumbassery", category: "Infrastructure", status: "completed" },
  { name: "Y Centre Shopping Mall", location: "Thriprayar", category: "Commercial", status: "completed" },
  { name: "Sobha City", location: "Thrissur", category: "Residential", status: "completed" },
  { name: "Muthoot Sanskara School", location: "Infopark", category: "Educational", status: "completed" },
  { name: "IBIS Hotel", location: "MG Road", category: "Hospitality", status: "completed" },
  { name: "Aster Medicity", location: "Kothad", category: "Healthcare", status: "completed" },
  { name: "Rajagiri Medical College", location: "Aluva", category: "Educational", status: "completed" },
  { name: "Lourdes Hospital", location: "Vaduthala", category: "Healthcare", status: "completed" },
  { name: "INS Dronacharya", location: "Fort Cochin", category: "Infrastructure", status: "completed" },
  { name: "Vijaya Hospital", location: "Kottarakkara", category: "Healthcare", status: "completed" },
  { name: "Viveka Hospital", location: "Calicut", category: "Healthcare", status: "completed" },
  { name: "DLF Riverside", location: "Kadavanthara", category: "Residential", status: "completed" },
  { name: "Nirmala Engineering College", location: "Chalakudy", category: "Educational", status: "completed" },
];

// Generate stable gradients from name hash
function nameToGradient(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = ((h << 5) - h + name.charCodeAt(i)) | 0;
  const hue1 = Math.abs(h % 60) + 100;
  const hue2 = Math.abs((h >> 8) % 60) + 140;
  return `linear-gradient(135deg, hsl(${hue1},15%,10%) 0%, hsl(${hue2},20%,15%) 50%, hsl(${hue1},10%,12%) 100%)`;
}

const CATEGORIES = ["All", "Residential", "Commercial", "Hospitality", "Healthcare", "Infrastructure", "Corporate", "Industrial", "Educational"];
const STATUS_FILTERS = ["All", "Ongoing", "Completed"];

/* ═══════════════════════ PAGE ═══════════════════════ */
export default function ProjectsPage() {
  const { mobile, tablet } = useScreen();
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);
  const gridRef = useRef(null);
  const gridInView = useMotionInView(gridRef, { once: true, margin: "-40px" });

  const filtered = useMemo(() => {
    return ALL_PROJECTS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (status !== "All" && p.status !== status.toLowerCase()) return false;
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.location.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [category, status, search]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const cols = mobile ? 1 : tablet ? 2 : 3;

  // Stats
  const totalOngoing = ALL_PROJECTS.filter(p => p.status === "ongoing").length;
  const totalCompleted = ALL_PROJECTS.filter(p => p.status === "completed").length;

  return (
    <>
      {/* ── HERO ── */}
      <section className="bg-sig-neutral-950 relative overflow-hidden pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-20 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 50% at 60% 40%, rgba(107,155,55,0.07), transparent 70%), radial-gradient(ellipse 40% 60% at 20% 70%, rgba(201,150,60,0.04), transparent)" }} />

        <div className="relative z-[1] max-w-[1200px] mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-block px-3 py-1 mb-5 bg-sig-gold-600/10 rounded-sm">
            <span className="text-[11px] text-sig-gold-500 tracking-[2px] uppercase">Portfolio</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
            className="font-[var(--font-display)] text-sig-neutral-100 font-normal leading-[1.05] mb-4"
            style={{ fontSize: mobile ? 36 : tablet ? 44 : 56 }}>
            Our <span className="italic text-sig-green-500">projects</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-sm sm:text-base text-sig-neutral-500 leading-relaxed max-w-[520px] mb-10">
            From international airports to luxury residences — explore our portfolio of {ALL_PROJECTS.length}+ projects delivered across India.
          </motion.p>

          {/* Stats */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
            className="flex gap-8 sm:gap-12">
            {[
              { label: "Total projects", value: ALL_PROJECTS.length },
              { label: "Ongoing", value: totalOngoing },
              { label: "Completed", value: totalCompleted },
              { label: "Categories", value: CATEGORIES.length - 1 },
            ].map((s, i) => (
              <div key={i}>
                <div className="font-[var(--font-display)] text-sig-green-500 font-normal" style={{ fontSize: mobile ? 24 : 32 }}>{s.value}</div>
                <div className="text-sig-neutral-500 tracking-[1.5px] uppercase" style={{ fontSize: mobile ? 9 : 11 }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FILTERS ── */}
      <section className="bg-sig-neutral-50 border-b border-sig-neutral-300 py-5 sm:py-6 px-5 sm:px-8 lg:px-[max(2rem,5vw)] sticky top-[60px] sm:top-[72px] z-[50] backdrop-blur-xl bg-sig-neutral-50/95">
        <div className="max-w-[1200px] mx-auto">
          {/* Search */}
          <div className="mb-4">
            <input type="text" placeholder="Search projects by name or location..."
              value={search} onChange={(e) => { setSearch(e.target.value); setVisibleCount(12); }}
              className="w-full sm:max-w-[400px] px-4 py-2.5 rounded border border-sig-neutral-300 bg-white text-sig-neutral-900 text-sm outline-none focus:border-sig-green-600 transition-colors placeholder:text-sig-neutral-500" />
          </div>

          <div className={`flex gap-4 sm:gap-8 ${mobile ? "flex-col" : "items-center"}`}>
            {/* Category filters */}
            <div className="flex gap-1.5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => { setCategory(c); setVisibleCount(12); }}
                  className={`shrink-0 px-3.5 py-1.5 rounded-sm border-none text-[11px] tracking-wider uppercase cursor-pointer transition-all duration-200 ${
                    category === c ? "bg-sig-neutral-900 text-sig-neutral-100" : "bg-transparent text-sig-neutral-700 hover:text-sig-neutral-900"
                  }`}>{c}</button>
              ))}
            </div>

            {/* Status filter */}
            <div className="flex gap-1.5 shrink-0">
              {STATUS_FILTERS.map((s) => (
                <button key={s} onClick={() => { setStatus(s); setVisibleCount(12); }}
                  className={`px-3.5 py-1.5 rounded-full border text-[11px] tracking-wider uppercase cursor-pointer transition-all duration-200 ${
                    status === s
                      ? s === "Ongoing" ? "border-sig-gold-600 bg-sig-gold-50 text-sig-gold-700" : "border-sig-green-600 bg-sig-green-50 text-sig-green-700"
                      : "border-sig-neutral-300 text-sig-neutral-700 hover:border-sig-neutral-500"
                  }`}>{s}{s !== "All" && ` (${s === "Ongoing" ? totalOngoing : totalCompleted})`}</button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="mt-3 text-xs text-sig-neutral-500">
            Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} projects
            {category !== "All" && <> in <span className="text-sig-green-600 font-medium">{category}</span></>}
            {status !== "All" && <> — <span className="text-sig-gold-600 font-medium">{status}</span></>}
          </div>
        </div>
      </section>

      {/* ── GRID ── */}
      <section ref={gridRef} className="bg-sig-neutral-50 py-8 sm:py-12 lg:py-16 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
        <div className="max-w-[1200px] mx-auto">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-center py-20">
                <div className="text-4xl mb-4 text-sig-neutral-300">◇</div>
                <h3 className="text-lg font-medium text-sig-neutral-700 mb-2">No projects found</h3>
                <p className="text-sm text-sig-neutral-500">Try adjusting your filters or search term.</p>
                <button onClick={() => { setCategory("All"); setStatus("All"); setSearch(""); }}
                  className="mt-4 px-6 py-2.5 rounded border border-sig-neutral-900 text-sig-neutral-900 text-xs font-semibold tracking-[1.5px] uppercase cursor-pointer bg-transparent">
                  Clear all filters
                </button>
              </motion.div>
            ) : (
              <motion.div layout className="grid gap-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
                {visible.map((p, i) => (
                  <motion.div key={`${p.name}-${p.location}`}
                    layout
                    variants={fadeUp}
                    initial="hidden"
                    animate={gridInView ? "visible" : "hidden"}
                    exit={{ opacity: 0, scale: 0.95 }}
                    custom={i % 6}
                    className="rounded overflow-hidden cursor-pointer group">

                    <div className="relative h-[180px] sm:h-[200px] overflow-hidden">
                      <BeforeAfter gradient={nameToGradient(p.name + p.location)} />
                      {/* Status badge */}
                      <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-sm text-[10px] font-semibold tracking-wider uppercase ${
                        p.status === "ongoing"
                          ? "bg-sig-gold-600/90 text-sig-neutral-900"
                          : "bg-sig-green-600/90 text-white"
                      }`}>{p.status}</div>
                    </div>

                    <div className="p-3.5 sm:p-4 bg-sig-neutral-100 border-t-2 border-sig-green-600 group-hover:bg-white transition-colors duration-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] text-sig-gold-600 tracking-[2px] uppercase">{p.category}</span>
                        <span className="text-[10px] text-sig-neutral-500 tracking-wider">{p.location}</span>
                      </div>
                      <h3 className="text-sig-neutral-900 font-medium" style={{ fontSize: mobile ? 14 : 15 }}>{p.name}</h3>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Load more */}
          {hasMore && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-10 sm:mt-14">
              <button onClick={() => setVisibleCount(v => v + 12)}
                className={`bg-transparent border border-sig-neutral-900 text-sig-neutral-900 py-3.5 rounded text-xs font-semibold tracking-[2px] uppercase cursor-pointer hover:bg-sig-neutral-900 hover:text-sig-neutral-100 transition-all duration-300 ${mobile ? "w-full" : "px-12"}`}>
                Load more projects ({filtered.length - visibleCount} remaining)
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-sig-neutral-950 py-16 sm:py-24 px-5 sm:px-[max(2rem,5vw)]">
        <div className="max-w-[700px] mx-auto text-center">
          <div className="text-[11px] text-sig-gold-500 tracking-[3px] uppercase mb-5">Your project next</div>
          <h2 className="font-[var(--font-display)] text-sig-neutral-100 font-normal leading-[1.15] mb-3" style={{ fontSize: mobile ? 28 : 40 }}>
            Want to see your space <span className="italic text-sig-green-500">on this list?</span>
          </h2>
          <p className="text-sm sm:text-[15px] text-sig-neutral-500 leading-relaxed mb-8">
            Join {ALL_PROJECTS.length}+ satisfied clients. Get a free, detailed quote for your project.
          </p>
          <div className={`flex gap-3 justify-center ${mobile ? "flex-col" : ""}`}>
            <Link to="/contact">
              <button className={`bg-sig-gold-600 text-sig-neutral-900 border-none py-4 rounded text-[13px] font-semibold tracking-[2px] uppercase cursor-pointer hover:bg-sig-gold-500 transition-all duration-300 ${mobile ? "w-full" : "px-10"}`}>
                Request a free quote
              </button>
            </Link>
            <a href="tel:+919605570007">
              <button className={`bg-transparent text-sig-neutral-300 border border-sig-neutral-700 py-4 rounded text-[13px] font-medium tracking-[2px] uppercase cursor-pointer hover:border-sig-neutral-500 transition-all duration-300 ${mobile ? "w-full" : "px-10"}`}>
                Call +91 9605570007
              </button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
