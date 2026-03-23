import { useState } from "react";
import { motion, useInView as useMotionInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useScreen } from "../hooks";
import Counter from "../components/Counter";
import BeforeAfter from "../components/BeforeAfter";

/* ─── Animation variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.7, ease: [0.4, 0, 0.2, 1] } }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({ opacity: 1, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const slideLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
};

const slideRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
};

function Section({ children, className = "", id }) {
  const ref = useRef(null);
  const inView = useMotionInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.section ref={ref} id={id} initial="hidden" animate={inView ? "visible" : "hidden"} className={className}>
      {children}
    </motion.section>
  );
}

/* ─── DATA ─── */
const STATS = [
  { value: 77, suffix: "+", label: "Projects delivered" },
  { value: 22, suffix: "", label: "Active projects" },
  { value: 6, suffix: "+", label: "Brand partners" },
  { value: 15, suffix: "+", label: "Years of craft" },
];

const SERVICES = [
  { title: "Interior Painting", desc: "Premium finishes for residential & commercial spaces with expert colour consultation.", icon: "◈" },
  { title: "Exterior Painting", desc: "Weather-resistant coatings for high-rises, villas & building facades across India.", icon: "◉" },
  { title: "Epoxy Flooring", desc: "Industrial-grade seamless floor coatings for factories, hospitals & commercial spaces.", icon: "⬡" },
  { title: "Waterproofing", desc: "Complete moisture protection using Dr. Fixit & Ardex Endura certified systems.", icon: "◎" },
  { title: "Texture Paints", desc: "Decorative wall effects, special finishes & artistic paint treatments.", icon: "◇" },
  { title: "Industrial Painting", desc: "Large-scale factory, infrastructure & institutional painting projects.", icon: "⬢" },
];

const PROJECTS = [
  { name: "Grand Hyatt Bolgatty", category: "Hospitality", type: "Full Interior & Exterior", gradient: "linear-gradient(135deg, #1a2a0a 0%, #2d4a14 40%, #4a3a1a 100%)" },
  { name: "Kannur International Airport", category: "Infrastructure", type: "Interior & Exterior Painting", gradient: "linear-gradient(135deg, #1a1a2a 0%, #2a3a4a 40%, #1a2a3a 100%)" },
  { name: "Lulu Mall Edapally", category: "Commercial", type: "Complete Paint Works", gradient: "linear-gradient(135deg, #2a1a1a 0%, #4a2a1a 40%, #3a2a0a 100%)" },
  { name: "Kochi Metro Project", category: "Infrastructure", type: "Station Painting Works", gradient: "linear-gradient(135deg, #0a1a2a 0%, #1a3a3a 40%, #0a2a2a 100%)" },
  { name: "Wipro Infopark Kochi", category: "Corporate", type: "Interior Painting", gradient: "linear-gradient(135deg, #1a1a1a 0%, #2a2a3a 40%, #1a2a2a 100%)" },
  { name: "Rajagiri Hospital Aluva", category: "Healthcare", type: "Specialized Coatings", gradient: "linear-gradient(135deg, #1a2a1a 0%, #0a3a2a 40%, #1a2a2a 100%)" },
];

const PARTNERS = ["/partner-logos/asian-paints.svg", "/partner-logos/berger.png", "/partner-logos/jotun.svg", "/partner-logos/dulux.jpeg", "/partner-logos/dr-fixit.png", "/partner-logos/ardex-endura.svg"];

const CLIENTS = ["Residential Houses", "High-Rise Buildings", "Property Developers", "Hospitality Companies", "Hospitals & Healthcare", "Educational Institutions"];

/* ═══════════════════════ HERO ═══════════════════════ */
function Hero() {
  const { mobile, tablet } = useScreen();

  return (
    <section className={`min-h-svh bg-sig-neutral-950 flex relative overflow-hidden ${mobile ? "items-end px-5 pb-14" : "items-center px-[max(2rem,5vw)]"}`}>
      {/* Ambient glow */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(107,155,55,0.08) 0%, transparent 70%), radial-gradient(ellipse 50% 80% at 20% 80%, rgba(201,150,60,0.04) 0%, transparent 60%)" }} />

      {/* Desktop/tablet image panel */}
      {!mobile && (
        <div className="absolute top-0 right-0 h-full flex items-center justify-center text-sig-neutral-700 text-[13px] tracking-[2px]"
          style={{ width: tablet ? "40%" : "45%", background: "linear-gradient(135deg, #3a3a3644, #2d4a1433)", clipPath: tablet ? "polygon(25% 0, 100% 0, 100% 100%, 0% 100%)" : "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)" }}>
          <img src="/hero-image.jpg" alt="Hero Image" />
        </div>
      )}

      {/* Mobile image + gradient overlay */}
      {mobile && <>
        <div className="absolute top-0 left-0 right-0 h-[55%] flex items-center justify-center text-sig-neutral-700 text-xs tracking-[2px]" style={{ background: "linear-gradient(135deg, #3a3a36, #2d4a1455)" }}>
          <img src="/hero-image.jpg" alt="Hero Image" />
        </div>
        <div className="absolute inset-0 z-[1]" style={{ background: "linear-gradient(180deg, #1a1a1800 0%, #1a1a18cc 50%, #1a1a18ff 80%)" }} />
      </>}

      <div className="relative z-[2] max-w-[1200px] mx-auto w-full pt-0 sm:pt-[100px]">
        <div className="max-w-full sm:max-w-[600px]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
            className="inline-block px-3.5 py-1 mb-5 sm:mb-8 border border-sig-gold-600/25 rounded-sm">
            <span className="text-[10px] sm:text-[11px] text-sig-gold-500 tracking-[2px] sm:tracking-[3px] uppercase">Est. Kochi — Premium Applicators</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.9 }}
            className="font-[var(--font-display)] text-sig-neutral-100 font-normal leading-[1.08] mb-5"
            style={{ fontSize: mobile ? 36 : tablet ? 44 : "clamp(42px, 5vw, 64px)" }}>
            Crafting spaces<br /><span className="italic text-sig-green-500">that inspire.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.7 }}
            className="text-sm sm:text-base text-sig-neutral-500 leading-relaxed max-w-[440px] mb-7 sm:mb-10">
            Premium painting, epoxy flooring & waterproofing for India's most distinguished residential, commercial & infrastructure projects.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: 0.7 }}
            className={`flex gap-3 ${mobile ? "flex-col" : ""}`}>
            <button className={`bg-sig-gold-600 text-sig-neutral-900 border-none py-3.5 rounded text-[13px] font-semibold tracking-[2px] uppercase cursor-pointer hover:bg-sig-gold-500 transition-all duration-300 ${mobile ? "w-full" : "px-9"}`}>
              Request a Quote
            </button>
            <Link to="/projects" className={`bg-transparent text-sig-neutral-300 border border-sig-neutral-700 py-3.5 rounded text-[13px] font-medium tracking-[2px] uppercase cursor-pointer hover:border-sig-neutral-500 transition-all duration-300 no-underline text-center block ${mobile ? "w-full" : "px-9"}`}>
              Explore Projects
            </Link>
          </motion.div>

          {!mobile && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
              className="flex gap-2 mt-14 items-center">
              <div className="w-10 h-px bg-sig-gold-600" />
              <span className="text-[11px] text-sig-neutral-700 tracking-[2px] uppercase">Scroll to discover</span>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════ STATS ═══════════════════════ */
function StatsBar() {
  const { mobile } = useScreen();
  const ref = useRef(null);
  const inView = useMotionInView(ref, { once: true, margin: "-40px" });

  return (
    <section ref={ref} className="bg-sig-neutral-900 border-y border-sig-neutral-800 py-8 sm:py-12 px-5 sm:px-[max(2rem,5vw)]">
      <div className={`max-w-[1200px] mx-auto grid gap-6 sm:gap-8 ${mobile ? "grid-cols-2" : "grid-cols-4"}`}>
        {STATS.map((s, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"} custom={i}
            className="text-center">
            <div className="font-[var(--font-display)] text-sig-green-500 font-normal mb-0.5" style={{ fontSize: mobile ? 32 : 42 }}>
              <Counter target={s.value} suffix={s.suffix} active={inView} />
            </div>
            <div className="text-sig-neutral-500 tracking-[2px] uppercase" style={{ fontSize: mobile ? 10 : 12 }}>{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════════ ABOUT ═══════════════════════ */
function AboutSection() {
  const { mobile, tablet } = useScreen();
  const stack = mobile || tablet;

  return (
    <Section id="about" className="bg-sig-neutral-50 py-16 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
      <div className={`max-w-[1200px] mx-auto grid items-center gap-10 sm:gap-20 ${stack ? "grid-cols-1" : "grid-cols-2"}`}>
        <motion.div variants={slideLeft} className={stack ? "order-2" : "order-1"}>
          <div className="text-[11px] text-sig-gold-600 tracking-[3px] uppercase mb-3">Who we are</div>
          <h2 className="font-[var(--font-display)] text-sig-neutral-900 font-normal leading-[1.15] mb-5" style={{ fontSize: mobile ? 28 : 36 }}>
            Built on precision.<br /><span className="italic text-sig-green-600">Driven by craft.</span>
          </h2>
          <p className="text-sm sm:text-[15px] text-sig-neutral-700 leading-relaxed mb-4">
            Signature Interiors & Contractors is the premium applicator of India's leading paint manufacturers. From residential villas to international airports, we deliver meticulous craftsmanship at every scale.
          </p>
          <p className="text-sm sm:text-[15px] text-sig-neutral-700 leading-relaxed mb-6">
            Our commitment to quality, professionalism, reliability and safety has earned us the trust of Kerala's most iconic developments.
          </p>
          <div className="flex flex-wrap gap-2">
            {CLIENTS.map((c) => (
              <span key={c} className="inline-block px-3 py-1 rounded-sm bg-sig-green-50 text-sig-green-700 text-[11px] sm:text-xs">{c}</span>
            ))}
          </div>
        </motion.div>

        <motion.div variants={slideRight} className={`rounded overflow-hidden relative ${stack ? "order-1 aspect-video" : "order-2 aspect-[4/5]"}`}>
          <div className="absolute inset-0 bg-sig-neutral-300 flex items-center justify-center text-sig-neutral-500 text-[13px] tracking-[2px]">
            <img src="/team.jpg" alt="About Image" className="object-cover h-full" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6" style={{ background: "linear-gradient(transparent, rgba(26,26,24,0.8))" }}>
            <p className="text-sig-neutral-100 text-xs sm:text-sm italic">"We pride ourselves in our personalized service to ensure customer satisfaction."</p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

/* ═══════════════════════ SERVICES ═══════════════════════ */
function ServicesSection() {
  const { mobile, tablet } = useScreen();
  const [hovered, setHovered] = useState(null);
  const cols = mobile ? 1 : tablet ? 2 : 3;

  const SERVICE_SLUGS = [
    "interior-painting",
    "exterior-painting",
    "epoxy-flooring",
    "waterproofing",
    "texture-paints",
    "industrial-painting",
  ];

  return (
    <Section id="services" className="bg-sig-neutral-950 py-16 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div variants={fadeUp} className="text-center mb-9 sm:mb-16">
          <div className="text-[11px] text-sig-gold-500 tracking-[3px] uppercase mb-3">Expertise</div>
          <h2 className="font-[var(--font-display)] text-sig-neutral-100 font-normal leading-[1.15]" style={{ fontSize: mobile ? 28 : 36 }}>
            Complete painting &<br /><span className="italic text-sig-green-500">coating solutions</span>
          </h2>
        </motion.div>
        <div className="grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: mobile ? 0 : 1 }}>
          {SERVICES.map((s, i) => (
            <Link
              key={i}
              to={`/services/${SERVICE_SLUGS[i]}`}
              className="no-underline"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <motion.div
                variants={fadeUp}
                custom={i}
                className={`cursor-pointer border-b border-sig-neutral-800 transition-colors duration-300 h-full ${
                  hovered === i ? "bg-sig-neutral-900" : ""
                } ${!mobile && i % cols !== cols - 1 ? "border-r border-r-sig-neutral-800" : ""}`}
                style={{ padding: mobile ? "28px 0" : "40px 32px" }}
              >
                <div className={`text-2xl mb-3 transition-colors duration-300 ${hovered === i ? "text-sig-gold-500" : "text-sig-neutral-700"}`}>{s.icon}</div>
                <h3 className="text-sig-neutral-100 font-medium mb-1.5" style={{ fontSize: mobile ? 16 : 18 }}>{s.title}</h3>
                <p className="text-[13px] text-sig-neutral-500 leading-relaxed">{s.desc}</p>
                <motion.div
                  animate={{ opacity: mobile || hovered === i ? 1 : 0, x: mobile || hovered === i ? 0 : -8 }}
                  className="mt-3 sm:mt-4 text-xs text-sig-gold-500 tracking-wider"
                >
                  Learn more →
                </motion.div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ═══════════════════════ PROJECTS ═══════════════════════ */
function ProjectsSection() {
  const { mobile, tablet } = useScreen();
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Hospitality", "Infrastructure", "Commercial", "Corporate", "Healthcare"];
  const cols = mobile ? 1 : tablet ? 2 : 3;
  const filtered = PROJECTS.filter(p => filter === "All" || p.category === filter);

  return (
    <Section id="projects" className="bg-sig-neutral-50 py-16 sm:py-20 lg:py-28 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
      <div className="max-w-[1200px] mx-auto">
        <motion.div variants={fadeUp} className={`flex mb-6 sm:mb-12 gap-5 ${mobile ? "flex-col items-start" : "justify-between items-end"}`}>
          <div>
            <div className="text-[11px] text-sig-gold-600 tracking-[3px] uppercase mb-3">Portfolio</div>
            <h2 className="font-[var(--font-display)] text-sig-neutral-900 font-normal" style={{ fontSize: mobile ? 28 : 36 }}>
              Featured <span className="italic text-sig-green-600">projects</span>
            </h2>
          </div>
          <div className={`flex gap-1.5 ${mobile ? "w-full overflow-x-auto" : ""}`} style={{ scrollbarWidth: "none" }}>
            {filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`shrink-0 px-4 py-2 rounded-sm border-none text-[11px] sm:text-xs tracking-wider uppercase cursor-pointer transition-all duration-300 ${
                  filter === f ? "bg-sig-neutral-900 text-sig-neutral-100" : "bg-transparent text-sig-neutral-700 hover:text-sig-neutral-900"
                }`}>{f}</button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid gap-4 sm:gap-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {filtered.map((p, i) => (
            <motion.div key={p.name} layout variants={fadeUp} custom={i}
              initial="hidden" animate="visible" exit="hidden"
              className="rounded overflow-hidden cursor-pointer group">
              <div className={`relative ${mobile ? "h-[200px]" : "h-[220px]"}`}>
                <BeforeAfter gradient={p.gradient} />
              </div>
              <div className="p-3.5 sm:p-4 bg-sig-neutral-100 border-t-2 border-sig-green-600">
                <div className="text-[10px] text-sig-gold-600 tracking-[2px] uppercase mb-1">{p.category}</div>
                <h3 className="text-sig-neutral-900 font-medium mb-0.5" style={{ fontSize: mobile ? 15 : 16 }}>{p.name}</h3>
                <p className="text-xs text-sig-neutral-500">{p.type}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={fadeIn} className="text-center mt-8 sm:mt-12">
          <Link to="/projects" className={`inline-block bg-transparent border border-sig-neutral-900 text-sig-neutral-900 py-3.5 rounded text-xs font-semibold tracking-[2px] uppercase cursor-pointer hover:bg-sig-neutral-900 hover:text-sig-neutral-100 transition-all duration-300 no-underline ${mobile ? "w-full text-center" : "px-10"}`}>
            View all 77+ projects
          </Link>
        </motion.div>
      </div>
    </Section>
  );
}

/* ═══════════════════════ PARTNERS ═══════════════════════ */
function PartnersSection() {
  const { mobile } = useScreen();

  return (
    <Section
      id="partners"
      className="bg-sig-neutral-900 border-y border-sig-neutral-800 py-12 sm:py-20 px-5 sm:px-[max(2rem,5vw)]"
    >
      <div className="max-w-[1200px] mx-auto text-center">
        <motion.div
          variants={fadeIn}
          className="text-sig-neutral-500 tracking-[3px] uppercase mb-5 sm:mb-8"
          style={{ fontSize: mobile ? 10 : 11 }}
        >
          Premium applicator of India's leading brands
        </motion.div>

        <div
          className={`grid justify-center gap-2.5 sm:gap-5 ${
            mobile ? "grid-cols-2" : `grid-cols-${PARTNERS.length}`
          }`}
          style={{
            gridTemplateColumns: mobile
              ? "repeat(2,1fr)"
              : `repeat(${PARTNERS.length}, auto)`
          }}
        >
          {PARTNERS.map((p, i) => (
            <motion.div
              key={p}
              variants={fadeUp}
              custom={i}
              className={`border border-sig-neutral-800 rounded flex items-center justify-center hover:border-sig-neutral-700 transition-all duration-300 ${
                mobile ? "py-3 px-2" : "py-4 px-7"
              }`}
            >
              <img
                src={p}
                alt={`Partner ${i}`}
                className="h-6 sm:h-8 object-contain opacity-70 hover:opacity-100 transition"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ═══════════════════════ CTA ═══════════════════════ */
function CTASection() {
  const { mobile } = useScreen();

  return (
    <Section className="bg-sig-neutral-950 py-16 sm:py-28 px-5 sm:px-[max(2rem,5vw)] relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, #2d4a1422, transparent)" }} />
      <motion.div variants={fadeUp} className="max-w-[700px] mx-auto text-center relative z-[1]">
        <div className="text-[11px] text-sig-gold-500 tracking-[3px] uppercase mb-5">Start your project</div>
        <h2 className="font-[var(--font-display)] text-sig-neutral-100 font-normal leading-[1.15] mb-3" style={{ fontSize: mobile ? 28 : "clamp(28px, 4vw, 44px)" }}>
          Ready to transform<br /><span className="italic text-sig-green-500">your space?</span>
        </h2>
        <p className="text-sm sm:text-[15px] text-sig-neutral-500 leading-relaxed mb-8">
          Whether it's a luxury residence, a commercial complex, or an industrial facility — we bring the same meticulous attention to every brushstroke.
        </p>
        <div className={`flex gap-3 justify-center ${mobile ? "flex-col" : ""}`}>
          <button className={`bg-sig-gold-600 text-sig-neutral-900 border-none py-4 rounded text-[13px] font-semibold tracking-[2px] uppercase cursor-pointer hover:bg-sig-gold-500 transition-all duration-300 ${mobile ? "w-full" : "px-10"}`}>
            Request a free quote
          </button>
          <button className={`bg-transparent text-sig-neutral-300 border border-sig-neutral-700 py-4 rounded text-[13px] font-medium tracking-[2px] uppercase cursor-pointer hover:border-sig-neutral-500 transition-all duration-300 ${mobile ? "w-full" : "px-10"}`}>
            Call +91 9605570007
          </button>
        </div>
      </motion.div>
    </Section>
  );
}

/* ═══════════════════════ PAGE ═══════════════════════ */
export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <PartnersSection />
      <CTASection />
    </>
  );
}
