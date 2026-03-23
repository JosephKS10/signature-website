import { useState, useRef, useCallback, useEffect } from "react";

export default function BeforeAfter({ gradient }) {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const drag = useRef(false);

  const move = useCallback((cx) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setPos(Math.max(5, Math.min(95, ((cx - r.left) / r.width) * 100)));
  }, []);

  useEffect(() => {
    const onM = (e) => { if (drag.current) move(e.touches ? e.touches[0].clientX : e.clientX); };
    const onU = () => { drag.current = false; };
    window.addEventListener("mousemove", onM);
    window.addEventListener("mouseup", onU);
    window.addEventListener("touchmove", onM, { passive: false });
    window.addEventListener("touchend", onU);
    return () => {
      window.removeEventListener("mousemove", onM);
      window.removeEventListener("mouseup", onU);
      window.removeEventListener("touchmove", onM);
      window.removeEventListener("touchend", onU);
    };
  }, [move]);

  return (
    <div ref={ref} className="relative w-full h-full cursor-col-resize overflow-hidden touch-none"
      onMouseDown={(e) => { drag.current = true; move(e.clientX); }}
      onTouchStart={(e) => { drag.current = true; move(e.touches[0].clientX); }}>
      <div className="absolute inset-0 opacity-70" style={{ background: gradient }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(245,245,240,0.06), rgba(245,245,240,0.02))", clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <div className="absolute top-0 bottom-0 w-0.5 -ml-px bg-sig-gold-500 z-[2]" style={{ left: `${pos}%` }} />
      <div className="absolute top-1/2 w-10 h-10 rounded-full bg-sig-gold-500 flex items-center justify-center z-[3] shadow-lg -translate-x-1/2 -translate-y-1/2" style={{ left: `${pos}%` }}>
        <span className="text-sig-neutral-900 text-base font-bold">⟨⟩</span>
      </div>
      <div className="absolute bottom-2.5 left-3 text-[10px] text-white/[0.45] tracking-[1.5px] uppercase">Before</div>
      <div className="absolute bottom-2.5 right-3 text-[10px] text-white/[0.45] tracking-[1.5px] uppercase">After</div>
    </div>
  );
}
