import { Link } from "react-router-dom";
import { useScreen } from "../hooks";

const FOOTER_COLS = [
  { title: "Services", items: [
    { label: "Interior Painting", to: "/services/interior-painting" },
    { label: "Exterior Painting", to: "/services/exterior-painting" },
    { label: "Epoxy Flooring", to: "/services/epoxy-flooring" },
    { label: "Waterproofing", to: "/services/waterproofing" },
    { label: "Texture Paints", to: "/services/texture-paints" },
    { label: "Industrial", to: "/services/industrial-painting" },
  ]},
  { title: "Company", items: [
    { label: "About Us", to: "/#about" },
    { label: "Projects", to: "/#projects" },
    { label: "Partners", to: "/#partners" },
    { label: "Contact", to: "/contact" },
  ]},
  { title: "Connect", items: [
    { label: "Facebook", to: "https://facebook.com/signaturekochi" },
    { label: "Instagram", to: "https://instagram.com/signature_interiors_kochi" },
    { label: "WhatsApp", to: "https://wa.me/919605570007" },
  ]},
];

export default function Footer() {
  const { mobile, tablet } = useScreen();

  return (
    <footer className="bg-sig-neutral-950 border-t border-sig-neutral-800 px-5 sm:px-8 lg:px-[max(2rem,5vw)] pt-12 sm:pt-16 pb-6 sm:pb-8">
      <div className="max-w-[1200px] mx-auto">
        <div className={`grid gap-8 sm:gap-12 mb-8 sm:mb-12 ${
          mobile ? "grid-cols-1" : tablet ? "grid-cols-2" : "grid-cols-[2fr_1fr_1fr_1fr]"
        }`}>
          <div>
            <div className="flex items-baseline gap-1.5 mb-3.5">
              <span className="font-[var(--font-display)] text-xl font-bold text-sig-green-500 italic">Signature</span>
              <span className="text-[9px] text-sig-neutral-500 tracking-[2.5px] uppercase">Interiors & Contractors</span>
            </div>
            <p className="text-[13px] text-sig-neutral-500 leading-relaxed max-w-[280px] mb-4">
              MRA-05, Mavelipuram Colony<br />Thrikkakara, Kakkanad<br />Cochin — 682030, Kerala
            </p>
            <p className="text-[13px] text-sig-neutral-500">
              <span className="text-sig-gold-500">signaturekochi21@gmail.com</span><br />+91 9605570007
            </p>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] text-sig-neutral-500 tracking-[2px] uppercase mb-3.5">{col.title}</h4>
              {col.items.map((item) =>
                item.to.startsWith("http") ? (
                  <a key={item.label} href={item.to} target="_blank" rel="noopener noreferrer"
                    className={`block text-[13px] text-sig-neutral-500 no-underline mb-2 hover:text-sig-neutral-300 transition-colors ${mobile ? "py-1" : ""}`}>{item.label}</a>
                ) : (
                  <Link key={item.label} to={item.to}
                    className={`block text-[13px] text-sig-neutral-500 no-underline mb-2 hover:text-sig-neutral-300 transition-colors ${mobile ? "py-1" : ""}`}>{item.label}</Link>
                )
              )}
            </div>
          ))}
        </div>

        <div className={`border-t border-sig-neutral-800 pt-5 flex justify-between items-center ${mobile ? "flex-col gap-2" : ""}`}>
          <p className={`text-[11px] text-sig-neutral-700 ${mobile ? "text-center" : ""}`}>© 2025 Signature Interiors & Contractors. All rights reserved.</p>
          <p className="text-[11px] text-sig-neutral-700">Designed with precision.</p>
        </div>
      </div>
    </footer>
  );
}
