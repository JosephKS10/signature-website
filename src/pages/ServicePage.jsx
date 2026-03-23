import { useState, useRef } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion, useInView as useMotionInView } from "framer-motion";
import { useScreen } from "../hooks";
import BeforeAfter from "../components/BeforeAfter";
import { SERVICES_DATA, getServiceTitle } from "../data/services";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.4, 0, 0.2, 1] },
  }),
};

function Section({ children, className = "" }) {
  const ref = useRef(null);
  const inView = useMotionInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export default function ServicePage() {
  const { slug } = useParams();
  const { mobile, tablet } = useScreen();
  const data = SERVICES_DATA[slug];
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  // Redirect if slug doesn't exist
  if (!data) return <Navigate to="/" replace />;

  // Split title for styling: first word normal, rest italic green
  const titleWords = data.title.split(" ");
  const firstWord = titleWords[0];
  const restWords = titleWords.slice(1).join(" ");

  return (
    <>
      {/* ── HERO ── */}
      <section className="bg-sig-neutral-950 relative overflow-hidden pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-20 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
        <div
          className="absolute inset-0 opacity-50"
          style={{ background: data.heroGradient }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, #1a1a1888, #1a1a18ee)",
          }}
        />

        <div className="relative z-[1] max-w-[1200px] mx-auto">
          {/* Breadcrumb */}
          <div className="text-sig-neutral-500 text-[11px] sm:text-xs tracking-wider mb-4 sm:mb-6">
            <Link to="/" className="text-sig-neutral-500 no-underline hover:text-sig-neutral-300 transition-colors">Home</Link>
            <span className="mx-2 text-sig-neutral-700">/</span>
            <Link to="/#services" className="text-sig-neutral-500 no-underline hover:text-sig-neutral-300 transition-colors">Services</Link>
            <span className="mx-2 text-sig-neutral-700">/</span>
            <span className="text-sig-gold-500">{data.title}</span>
          </div>

          <div className="max-w-[680px]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-block px-3 py-1 mb-5 bg-sig-green-600/10 rounded-sm"
            >
              <span className="text-[11px] text-sig-green-500 tracking-[2px] uppercase">
                Our services
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-[var(--font-display)] text-sig-neutral-100 font-normal leading-[1.05] mb-4"
              style={{ fontSize: mobile ? 36 : tablet ? 48 : 56 }}
            >
              {firstWord}{" "}
              <span className="italic text-sig-green-500">{restWords}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="font-[var(--font-display)] italic text-sig-neutral-300 mb-2"
              style={{ fontSize: mobile ? 14 : 18 }}
            >
              {data.tagline}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-sm sm:text-[15px] text-sig-neutral-500 leading-relaxed max-w-[560px] mb-8"
            >
              {data.heroDesc}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Link to="/contact">
                <button
                  className={`bg-sig-gold-600 text-sig-neutral-900 border-none py-3.5 rounded text-[13px] font-semibold tracking-[2px] uppercase cursor-pointer hover:bg-sig-gold-500 transition-all ${
                    mobile ? "w-full" : "px-9"
                  }`}
                >
                  Get a quote for {data.title.toLowerCase()}
                </button>
              </Link>
            </motion.div>
          </div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className={`mt-12 grid bg-sig-neutral-800 rounded overflow-hidden gap-px ${
              mobile ? "grid-cols-2" : "grid-cols-4"
            }`}
          >
            {data.highlights.map((h, i) => (
              <div
                key={i}
                className="bg-sig-neutral-900 py-4 sm:py-5 px-3 sm:px-6 text-center"
              >
                <div
                  className="font-[var(--font-display)] text-sig-green-500 font-normal"
                  style={{ fontSize: mobile ? 22 : 28 }}
                >
                  {h.number}
                </div>
                <div
                  className="text-sig-neutral-500 tracking-[1.5px] uppercase mt-0.5"
                  style={{ fontSize: mobile ? 10 : 11 }}
                >
                  {h.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <Section className="bg-sig-neutral-50 py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
        <div className="max-w-[1200px] mx-auto">
          <motion.div variants={fadeUp} className="max-w-[720px] mb-10 sm:mb-16">
            <div className="text-[11px] text-sig-gold-600 tracking-[3px] uppercase mb-4">
              Overview
            </div>
            <p
              className="font-[var(--font-display)] text-sig-neutral-900 font-normal leading-snug mb-4"
              style={{ fontSize: mobile ? 20 : 24 }}
            >
              {data.overview.lead}
            </p>
            <p className="text-sm sm:text-[15px] text-sig-neutral-700 leading-relaxed">
              {data.overview.body}
            </p>
          </motion.div>
          <div
            className={`grid gap-5 sm:gap-6 ${
              mobile
                ? "grid-cols-1"
                : tablet
                ? "grid-cols-2"
                : "grid-cols-4"
            }`}
          >
            {data.overview.benefits.map((b, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                className="p-5 sm:p-7 bg-sig-neutral-100 rounded border-t-2 border-sig-green-600"
              >
                <div className="text-[11px] text-sig-gold-600 tracking-[2px] uppercase mb-2">
                  0{i + 1}
                </div>
                <h3 className="text-base font-medium text-sig-neutral-900 mb-2">
                  {b.title}
                </h3>
                <p className="text-[13px] text-sig-neutral-700 leading-relaxed">
                  {b.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── PROCESS ── */}
      <Section className="bg-sig-neutral-950 py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
        <div className="max-w-[1200px] mx-auto">
          <motion.div variants={fadeUp} className="text-center mb-10 sm:mb-16">
            <div className="text-[11px] text-sig-gold-500 tracking-[3px] uppercase mb-3">
              How we work
            </div>
            <h2
              className="font-[var(--font-display)] text-sig-neutral-100 font-normal"
              style={{ fontSize: mobile ? 28 : 36 }}
            >
              Our <span className="italic text-sig-green-500">process</span>
            </h2>
          </motion.div>

          {mobile ? (
            <div className="flex flex-col">
              {data.process.map((p, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  custom={i}
                  className="flex gap-4 relative"
                  style={{
                    paddingBottom: i < data.process.length - 1 ? 32 : 0,
                  }}
                >
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-9 h-9 rounded-full bg-sig-gold-600 text-sig-neutral-900 flex items-center justify-center text-xs font-semibold shrink-0">
                      {p.step}
                    </div>
                    {i < data.process.length - 1 && (
                      <div className="w-px flex-1 bg-sig-neutral-800 mt-2" />
                    )}
                  </div>
                  <div className="pt-1.5">
                    <h4 className="text-[15px] font-medium text-sig-neutral-100 mb-1.5">
                      {p.title}
                    </h4>
                    <p className="text-[13px] text-sig-neutral-500 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex relative">
              <div className="absolute top-5 left-10 right-10 h-px bg-sig-neutral-800" />
              {data.process.map((p, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  custom={i}
                  onMouseEnter={() => setActiveStep(i)}
                  className="flex-1 text-center cursor-pointer relative px-3"
                >
                  <motion.div
                    animate={{
                      backgroundColor:
                        activeStep === i ? "#C9963C" : "#3a3a36",
                      color: activeStep === i ? "#2C2C2A" : "#9E9E98",
                    }}
                    className="w-10 h-10 rounded-full mx-auto mb-5 flex items-center justify-center text-[13px] font-semibold relative z-[1]"
                  >
                    {p.step}
                  </motion.div>
                  <h4
                    className={`text-sm font-medium mb-2 transition-colors duration-300 ${
                      activeStep === i
                        ? "text-sig-neutral-100"
                        : "text-sig-neutral-500"
                    }`}
                  >
                    {p.title}
                  </h4>
                  <motion.p
                    animate={{
                      maxHeight: activeStep === i ? 80 : 0,
                      opacity: activeStep === i ? 1 : 0,
                    }}
                    className="text-xs text-sig-neutral-500 leading-relaxed overflow-hidden"
                  >
                    {p.desc}
                  </motion.p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </Section>

      {/* ── PRODUCTS ── */}
      <Section className="bg-sig-neutral-900 border-y border-sig-neutral-800 py-12 sm:py-16 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            variants={fadeUp}
            className="text-center text-sig-neutral-500 tracking-[3px] uppercase mb-5 sm:mb-8"
            style={{ fontSize: mobile ? 10 : 11 }}
          >
            Products we use
          </motion.div>
          <div
            className={`grid gap-4 sm:gap-5 ${
              mobile
                ? "grid-cols-1"
                : tablet
                ? "grid-cols-2"
                : "grid-cols-4"
            }`}
          >
            {data.products.map((p, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                className="p-4 sm:p-6 border border-sig-neutral-800 rounded"
              >
                <div className="text-sm font-medium text-sig-gold-500 mb-2.5">
                  {p.brand}
                </div>
                {p.items.map((item, j) => (
                  <div
                    key={j}
                    className="text-[13px] text-sig-neutral-500 leading-relaxed pl-3 relative"
                  >
                    <span className="absolute left-0 text-sig-green-600">
                      ·
                    </span>
                    {item}
                  </div>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── GALLERY ── */}
      <Section className="bg-sig-neutral-50 py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
        <div className="max-w-[1200px] mx-auto">
          <motion.div variants={fadeUp} className="mb-7 sm:mb-12">
            <div className="text-[11px] text-sig-gold-600 tracking-[3px] uppercase mb-3">
              Our work
            </div>
            <h2
              className="font-[var(--font-display)] text-sig-neutral-900 font-normal"
              style={{ fontSize: mobile ? 28 : 36 }}
            >
              Project{" "}
              <span className="italic text-sig-green-600">gallery</span>
            </h2>
          </motion.div>
          <div
            className={`grid gap-4 ${mobile ? "grid-cols-1" : "grid-cols-2"}`}
          >
            {data.gallery.map((g, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                className="rounded overflow-hidden"
              >
                <div
                  className="relative"
                  style={{ height: mobile ? 200 : 260 }}
                >
                  <BeforeAfter gradient={g.gradient} />
                </div>
                <div className="p-3.5 sm:p-4 bg-sig-neutral-100 border-t-2 border-sig-green-600">
                  <h4 className="text-[15px] font-medium text-sig-neutral-900 mb-0.5">
                    {g.title}
                  </h4>
                  <p className="text-xs text-sig-neutral-500">{g.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── FAQ ── */}
      <Section className="bg-sig-neutral-950 py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
        <div className="max-w-[800px] mx-auto">
          <motion.div variants={fadeUp} className="text-center mb-9 sm:mb-14">
            <div className="text-[11px] text-sig-gold-500 tracking-[3px] uppercase mb-3">
              Questions
            </div>
            <h2
              className="font-[var(--font-display)] text-sig-neutral-100 font-normal"
              style={{ fontSize: mobile ? 28 : 36 }}
            >
              Frequently{" "}
              <span className="italic text-sig-green-500">asked</span>
            </h2>
          </motion.div>
          {data.faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i * 0.5}
                onClick={() => setOpenFaq(isOpen ? -1 : i)}
                className="border-b border-sig-neutral-800 cursor-pointer py-5 sm:py-6"
              >
                <div className="flex justify-between items-start gap-4">
                  <h4
                    className={`font-medium leading-snug transition-colors duration-300 ${
                      isOpen
                        ? "text-sig-neutral-100"
                        : "text-sig-neutral-300"
                    }`}
                    style={{ fontSize: mobile ? 14 : 16 }}
                  >
                    {faq.q}
                  </h4>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="text-xl text-sig-gold-500 shrink-0 leading-none"
                  >
                    +
                  </motion.span>
                </div>
                <motion.div
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  initial={false}
                  className="overflow-hidden"
                >
                  <p className="text-[13px] sm:text-sm text-sig-neutral-500 leading-relaxed mt-3 pr-10">
                    {faq.a}
                  </p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* ── RELATED + CTA ── */}
      <Section className="bg-sig-neutral-50 py-16 sm:py-20 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
        <div className="max-w-[1200px] mx-auto">
          {/* Related services */}
          <motion.div variants={fadeUp} className="mb-12 sm:mb-16">
            <div className="text-[11px] text-sig-gold-600 tracking-[3px] uppercase mb-5">
              Related services
            </div>
            <div className="flex gap-3 sm:gap-4 flex-wrap">
              {data.relatedServices.map((relSlug) => (
                <Link
                  key={relSlug}
                  to={`/services/${relSlug}`}
                  className="px-5 sm:px-7 py-3 sm:py-3.5 rounded border border-sig-neutral-300 no-underline text-sig-neutral-900 text-sm font-medium flex items-center gap-2 hover:border-sig-green-600 hover:text-sig-green-600 transition-all duration-300"
                >
                  {getServiceTitle(relSlug)}
                  <span className="text-sig-gold-600">→</span>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            variants={fadeUp}
            className="bg-sig-neutral-950 rounded-lg p-10 sm:p-14 text-center"
          >
            <h3
              className="font-[var(--font-display)] text-sig-neutral-100 font-normal mb-3"
              style={{ fontSize: mobile ? 24 : 32 }}
            >
              Ready to start your{" "}
              <span className="italic text-sig-green-500">
                {data.title.toLowerCase()}
              </span>{" "}
              project?
            </h3>
            <p className="text-sm sm:text-[15px] text-sig-neutral-500 mb-7 leading-relaxed">
              Get a detailed, written quote — including products, timeline and
              payment terms.
            </p>
            <div
              className={`flex gap-3 justify-center ${
                mobile ? "flex-col" : ""
              }`}
            >
              <Link to="/contact">
                <button
                  className={`bg-sig-gold-600 text-sig-neutral-900 border-none py-4 rounded text-[13px] font-semibold tracking-[2px] uppercase cursor-pointer ${
                    mobile ? "w-full" : "px-10"
                  }`}
                >
                  Request a free quote
                </button>
              </Link>
              <a href="tel:+919605570007">
                <button
                  className={`bg-transparent text-sig-neutral-300 border border-sig-neutral-700 py-4 rounded text-[13px] font-medium tracking-[2px] uppercase cursor-pointer ${
                    mobile ? "w-full" : "px-10"
                  }`}
                >
                  Call +91 9605570007
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </Section>
    </>
  );
}