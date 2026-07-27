"use client";

import { useEffect, useRef } from "react";

const badges = ["ISO 9001", "ISO 20000", "ISO 27001"];

export default function IsoSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("opacity-100", "translate-y-0"); },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="iso"
      className="py-[88px] border-b relative"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="max-w-[920px] mx-auto px-6">
        <div
          ref={ref}
          className="opacity-0 translate-y-6 transition-all duration-700 ease-out"
        >
          {/* Eyebrow */}
          <div
            className="text-[12.5px] tracking-[0.06em] text-[var(--text-dim)] flex items-center gap-2 mb-[14px]"
            style={{ fontFamily: "var(--mono)", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}
          >
            <span className="text-[var(--teal)] font-bold">$</span>
            <span
              className="w-[7px] h-[7px] rounded-full inline-block"
              style={{ background: "var(--gold)", boxShadow: "0 0 8px 2px var(--gold)" }}
            />
            ./certifications
          </div>

          <h2
            className="font-bold mb-[18px]"
            style={{
              fontFamily: "var(--mono)",
              fontSize: "clamp(24px,4vw,36px)",
              letterSpacing: "-0.01em",
              textShadow: "0 4px 24px rgba(0,0,0,0.85)",
            }}
          >
            Certified, not just claimed
          </h2>

          <div className="flex flex-wrap gap-[14px] mt-[10px]">
            {badges.map((b) => (
              <span
                key={b}
                className="glass-chip text-[12.5px] px-[14px] py-2 rounded-full tracking-[0.03em]"
                style={{
                  fontFamily: "var(--mono)",
                  color: "var(--teal)",
                }}
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
