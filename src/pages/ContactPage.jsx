import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView as useMotionInView } from "framer-motion";
import { useScreen } from "../hooks";

const SERVICES = [
  { id: "interior", label: "Interior Painting", icon: "◈" },
  { id: "exterior", label: "Exterior Painting", icon: "◉" },
  { id: "epoxy", label: "Epoxy Flooring", icon: "⬡" },
  { id: "waterproof", label: "Waterproofing", icon: "◎" },
  { id: "texture", label: "Texture Paints", icon: "◇" },
  { id: "industrial", label: "Industrial Painting", icon: "⬢" },
];

const PROJECT_TYPES = ["Residential", "Commercial", "Hospitality", "Healthcare", "Educational", "Industrial", "Infrastructure"];

/* ─── REUSABLE INPUT ─── */
function Input({ label, type = "text", placeholder, value, onChange, error, ...props }) {
  const Tag = type === "textarea" ? "textarea" : "input";
  return (
    <div className="mb-4 sm:mb-5">
      <label className="block text-xs font-medium text-sig-neutral-700 tracking-wide mb-1.5">{label}</label>
      <Tag type={type !== "textarea" ? type : undefined} placeholder={placeholder} value={value} onChange={onChange}
        rows={type === "textarea" ? 4 : undefined}
        className={`w-full px-3.5 py-3 rounded border bg-sig-neutral-50 text-sig-neutral-900 text-sm outline-none transition-colors duration-300 focus:border-sig-green-600 resize-y font-[inherit] ${error ? "border-red-500" : "border-sig-neutral-300"}`}
        {...props} />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

/* ─── STEP 1 ─── */
function StepService({ selected, setSelected, mobile }) {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
      <h3 className="text-lg sm:text-xl font-medium text-sig-neutral-900 mb-1.5">What do you need?</h3>
      <p className="text-[13px] text-sig-neutral-500 mb-6">Select one or more services.</p>
      <div className={`grid gap-2.5 ${mobile ? "grid-cols-2" : "grid-cols-3"}`}>
        {SERVICES.map((s) => {
          const active = selected.includes(s.id);
          return (
            <motion.div key={s.id} whileTap={{ scale: 0.97 }}
              onClick={() => active ? setSelected(selected.filter(x => x !== s.id)) : setSelected([...selected, s.id])}
              className={`p-3.5 sm:p-4.5 rounded cursor-pointer border-[1.5px] transition-all duration-200 ${
                active ? "border-sig-green-600 bg-sig-green-50" : "border-sig-neutral-300 bg-sig-neutral-50 hover:border-sig-neutral-500"
              }`}>
              <div className={`text-xl mb-1.5 transition-colors ${active ? "text-sig-green-600" : "text-sig-neutral-500"}`}>{s.icon}</div>
              <div className={`text-xs sm:text-[13px] font-medium ${active ? "text-sig-green-700" : "text-sig-neutral-700"}`}>{s.label}</div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ─── STEP 2 ─── */
function StepDetails({ form, setForm, mobile }) {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
      <h3 className="text-lg sm:text-xl font-medium text-sig-neutral-900 mb-1.5">Tell us about your project</h3>
      <p className="text-[13px] text-sig-neutral-500 mb-6">The more detail, the more accurate our quote.</p>

      <div className="mb-4 sm:mb-5">
        <label className="block text-xs font-medium text-sig-neutral-700 tracking-wide mb-2">Project type</label>
        <div className="flex gap-2 flex-wrap">
          {PROJECT_TYPES.map((t) => (
            <button key={t} onClick={() => setForm({ ...form, projectType: t })}
              className={`px-4 py-2 rounded-full border text-xs font-medium cursor-pointer transition-all duration-200 ${
                form.projectType === t ? "border-sig-green-600 bg-sig-green-50 text-sig-green-700" : "border-sig-neutral-300 text-sig-neutral-700 hover:border-sig-neutral-500"
              }`}>{t}</button>
          ))}
        </div>
      </div>

      <div className={`grid gap-0 sm:gap-4 ${mobile ? "grid-cols-1" : "grid-cols-2"}`}>
        <Input label="Approximate area (sq.ft)" placeholder="e.g. 1500" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
        <Input label="Location / city" placeholder="e.g. Kochi" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
      </div>
      <Input label="Project description" type="textarea" placeholder="Describe your project — surface conditions, requirements, preferred colours..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

      <div className="mb-4">
        <label className="block text-xs font-medium text-sig-neutral-700 tracking-wide mb-2">Reference photos (optional)</label>
        <div className="p-7 rounded border-[1.5px] border-dashed border-sig-neutral-300 bg-sig-neutral-50 text-center cursor-pointer hover:border-sig-green-600 transition-colors duration-300">
          <div className="text-2xl text-sig-neutral-500 mb-2">+</div>
          <p className="text-[13px] text-sig-neutral-500">Drop photos here or <span className="text-sig-green-600 font-medium">browse files</span></p>
          <p className="text-[11px] text-sig-neutral-500 mt-1">JPG, PNG up to 10MB each</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── STEP 3 ─── */
function StepContact({ form, setForm, errors, mobile }) {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
      <h3 className="text-lg sm:text-xl font-medium text-sig-neutral-900 mb-1.5">Your contact details</h3>
      <p className="text-[13px] text-sig-neutral-500 mb-6">We'll respond within 24 hours with a detailed quote.</p>

      <div className={`grid gap-0 sm:gap-4 ${mobile ? "grid-cols-1" : "grid-cols-2"}`}>
        <Input label="Full name *" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
        <Input label="Phone number *" type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} error={errors.phone} />
      </div>
      <Input label="Email address *" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />

      <div className={`grid gap-4 ${mobile ? "grid-cols-1" : "grid-cols-2"}`}>
        <div className="mb-4">
          <label className="block text-xs font-medium text-sig-neutral-700 tracking-wide mb-1.5">Preferred contact method</label>
          <div className="flex gap-2">
            {["Phone", "Email", "WhatsApp"].map((m) => (
              <button key={m} onClick={() => setForm({ ...form, contactMethod: m })}
                className={`flex-1 py-2.5 rounded border text-xs font-medium cursor-pointer transition-all duration-200 ${
                  form.contactMethod === m ? "border-sig-green-600 bg-sig-green-50 text-sig-green-700" : "border-sig-neutral-300 text-sig-neutral-700"
                }`}>{m}</button>
            ))}
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-xs font-medium text-sig-neutral-700 tracking-wide mb-1.5">Best time to reach you</label>
          <div className="flex gap-2">
            {["Morning", "Afternoon", "Evening"].map((t) => (
              <button key={t} onClick={() => setForm({ ...form, bestTime: t })}
                className={`flex-1 py-2.5 rounded border text-xs font-medium cursor-pointer transition-all duration-200 ${
                  form.bestTime === t ? "border-sig-green-600 bg-sig-green-50 text-sig-green-700" : "border-sig-neutral-300 text-sig-neutral-700"
                }`}>{t}</button>
            ))}
          </div>
        </div>
      </div>
      <Input label="Anything else? (optional)" type="textarea" placeholder="Special requirements, budget range..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
    </motion.div>
  );
}

/* ─── FORM WRAPPER ─── */
function QuoteForm({ mobile }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [selectedServices, setSelectedServices] = useState([]);
  const [form, setForm] = useState({ projectType: "", area: "", location: "", description: "", name: "", phone: "", email: "", contactMethod: "Phone", bestTime: "Morning", notes: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.phone.trim()) e.phone = "Required";
    if (!form.email.trim()) e.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12 sm:py-16">
        <div className="w-16 h-16 rounded-full mx-auto mb-6 bg-sig-green-50 flex items-center justify-center text-3xl text-sig-green-600">✓</div>
        <h3 className="font-[var(--font-display)] text-sig-neutral-900 font-normal mb-3" style={{ fontSize: mobile ? 24 : 28 }}>
          Quote request <span className="italic text-sig-green-600">received!</span>
        </h3>
        <p className="text-sm text-sig-neutral-700 leading-relaxed max-w-[400px] mx-auto mb-2">Our team will send you a detailed quote within 24 hours.</p>
        <p className="text-[13px] text-sig-neutral-500 mb-8">Urgent? Call <span className="text-sig-gold-600 font-medium">+91 9605570007</span></p>
        <button onClick={() => { setSubmitted(false); setStep(1); setSelectedServices([]); setForm({ projectType: "", area: "", location: "", description: "", name: "", phone: "", email: "", contactMethod: "Phone", bestTime: "Morning", notes: "" }); }}
          className="bg-transparent border border-sig-neutral-900 text-sig-neutral-900 px-8 py-3 rounded text-xs font-semibold tracking-[1.5px] uppercase cursor-pointer">Submit another</button>
      </motion.div>
    );
  }

  return (
    <div>
      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-7 sm:mb-9">
        {[1, 2, 3].map((s, i) => (
          <div key={s} className={`flex items-center ${i < 2 ? "flex-1" : ""}`}>
            <motion.div onClick={() => { if (s < step) setStep(s); }}
              animate={{ backgroundColor: step >= s ? "#6B9B37" : "#d4d4ce", color: step >= s ? "#fff" : "#5A5A56" }}
              className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-semibold"
              style={{ cursor: s < step ? "pointer" : "default" }}>
              {step > s ? "✓" : s}
            </motion.div>
            {i < 2 && <motion.div animate={{ backgroundColor: step > s ? "#6B9B37" : "#d4d4ce" }} className="flex-1 h-0.5 mx-2 rounded-sm" />}
          </div>
        ))}
      </div>

      <div className="flex justify-between mb-6 sm:mb-8 -mt-2">
        {["Service", "Details", "Contact"].map((label, i) => (
          <span key={label} className={`text-[10px] tracking-[1.5px] uppercase flex-1 ${
            i === 0 ? "text-left" : i === 2 ? "text-right" : "text-center"
          } ${step === i + 1 ? "text-sig-green-600 font-semibold" : "text-sig-neutral-500"}`}>{label}</span>
        ))}
      </div>

      <div className="min-h-[300px] sm:min-h-[360px]">
        <AnimatePresence mode="wait">
          {step === 1 && <StepService key="s1" selected={selectedServices} setSelected={setSelectedServices} mobile={mobile} />}
          {step === 2 && <StepDetails key="s2" form={form} setForm={setForm} mobile={mobile} />}
          {step === 3 && <StepContact key="s3" form={form} setForm={setForm} errors={errors} mobile={mobile} />}
        </AnimatePresence>
      </div>

      <div className="flex justify-between gap-3 mt-6 pt-5 border-t border-sig-neutral-300">
        {step > 1 ? (
          <button onClick={() => setStep(step - 1)} className="bg-transparent border border-sig-neutral-300 text-sig-neutral-700 px-7 py-3 rounded text-xs font-semibold tracking-[1.5px] uppercase cursor-pointer hover:border-sig-neutral-500 transition-colors">Back</button>
        ) : <div />}
        {step < 3 ? (
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => { if (step === 1 && selectedServices.length === 0) return; setStep(step + 1); }}
            className={`border-none px-8 py-3 rounded text-xs font-semibold tracking-[1.5px] uppercase transition-all duration-300 ${
              step === 1 && selectedServices.length === 0 ? "bg-sig-neutral-300 text-sig-neutral-500 cursor-not-allowed" : "bg-sig-gold-600 text-sig-neutral-900 cursor-pointer hover:bg-sig-gold-500"
            }`}>Continue</motion.button>
        ) : (
          <motion.button whileTap={{ scale: 0.97 }} onClick={() => { if (validate()) setSubmitted(true); }}
            className="bg-sig-gold-600 text-sig-neutral-900 border-none px-8 py-3 rounded text-xs font-semibold tracking-[1.5px] uppercase cursor-pointer hover:bg-sig-gold-500 transition-colors">Submit quote request</motion.button>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════ PAGE ═══════════════════════ */
export default function ContactPage() {
  const { mobile, tablet } = useScreen();
  const stack = mobile || tablet;
  const ref = useRef(null);
  const inView = useMotionInView(ref, { once: true, margin: "-40px" });

  const infoItems = [
    { label: "Address", value: "MRA-05, Mavelipuram Colony\nThrikkakara, Kakkanad\nCochin — 682030, Kerala", icon: "⌂" },
    { label: "Phone", value: "+91 9605570007", icon: "☏" },
    { label: "Email", value: "signaturekochi21@gmail.com", icon: "✉" },
    { label: "Hours", value: "Monday – Saturday\n9:00 AM – 6:00 PM", icon: "◷" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-sig-neutral-950 relative overflow-hidden pt-24 sm:pt-32 lg:pt-36 pb-12 sm:pb-14 lg:pb-18 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 50% at 30% 60%, rgba(107,155,55,0.06), transparent 70%)" }} />
        <div className="relative z-[1] max-w-[1200px] mx-auto max-w-[600px]">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-block px-3 py-1 mb-5 bg-sig-gold-600/10 rounded-sm">
            <span className="text-[11px] text-sig-gold-500 tracking-[2px] uppercase">Get in touch</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
            className="font-[var(--font-display)] text-sig-neutral-100 font-normal leading-[1.08] mb-3.5"
            style={{ fontSize: mobile ? 32 : tablet ? 40 : 48 }}>
            Let's discuss your <span className="italic text-sig-green-500">project.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-sm sm:text-base text-sig-neutral-500 leading-relaxed max-w-[480px]">
            Tell us about your space and requirements — we'll provide a comprehensive, written quote with products, timeline and payment terms.
          </motion.p>
        </div>
      </section>

      {/* Form + sidebar */}
      <section ref={ref} className="bg-sig-neutral-50 py-10 sm:py-12 lg:py-16 px-5 sm:px-8 lg:px-[max(2rem,5vw)]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className={`max-w-[1200px] mx-auto grid items-start gap-12 sm:gap-12 lg:gap-16 ${stack ? "grid-cols-1" : "grid-cols-[1.4fr_1fr]"}`}>

          <div className="bg-white rounded-lg border border-sig-neutral-300 p-5 sm:p-7 lg:p-9">
            <QuoteForm mobile={mobile} />
          </div>

          <div>
            <div className="p-4 sm:p-5 rounded bg-sig-green-50 border-l-[3px] border-sig-green-600 mb-6">
              <div className="text-sm font-medium text-sig-green-700 mb-0.5">We respond within 24 hours</div>
              <div className="text-xs text-sig-green-700/70">Detailed written quotes — free, no obligation.</div>
            </div>

            {infoItems.map((item, i) => (
              <div key={i} className="flex gap-3.5 items-start py-4.5 border-b border-sig-neutral-300">
                <div className="w-9 h-9 rounded shrink-0 bg-sig-neutral-100 flex items-center justify-center text-base text-sig-gold-600">{item.icon}</div>
                <div>
                  <div className="text-[11px] text-sig-neutral-500 tracking-[1.5px] uppercase mb-1">{item.label}</div>
                  <div className="text-sm text-sig-neutral-900 whitespace-pre-line leading-relaxed">{item.value}</div>
                </div>
              </div>
            ))}

            <div className="mt-6">
              <div className="text-[11px] text-sig-neutral-500 tracking-[1.5px] uppercase mb-3">Follow us</div>
              <div className="flex gap-2.5">
                {["Facebook", "Instagram", "WhatsApp"].map((s) => (
                  <a key={s} href="#" className="px-4 py-2 rounded border border-sig-neutral-300 no-underline text-xs text-sig-neutral-700 font-medium hover:border-sig-green-600 hover:text-sig-green-600 transition-colors">{s}</a>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded overflow-hidden bg-sig-neutral-300 flex items-center justify-center text-sig-neutral-500 text-[13px] tracking-[2px]" style={{ height: mobile ? 180 : 220 }}>
              GOOGLE MAP EMBED
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trust strip */}
      <section className="bg-sig-neutral-950 border-t border-sig-neutral-800 py-10 sm:py-12 px-5 sm:px-[max(2rem,5vw)]">
        <div className={`max-w-[1200px] mx-auto grid text-center gap-6 sm:gap-10 ${mobile ? "grid-cols-1" : "grid-cols-3"}`}>
          {[
            { title: "Free, no-obligation quotes", desc: "Detailed written proposals with zero pressure." },
            { title: "Certified applicators", desc: "Official partners of Asian Paints, Berger, Jotun and Dulux." },
            { title: "Quality guaranteed", desc: "Full workmanship guarantee on every project." },
          ].map((t, i) => (
            <div key={i}>
              <div className="text-[15px] font-medium text-sig-neutral-100 mb-1.5">{t.title}</div>
              <div className="text-[13px] text-sig-neutral-500 leading-relaxed">{t.desc}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
