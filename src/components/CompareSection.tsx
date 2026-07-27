"use client";

import { useEffect, useRef } from "react";
import { brochureCompare } from "@/lib/brochure";

export default function CompareSection() {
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
      id="compare"
      className="py-[88px] border-b relative"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="max-w-[920px] mx-auto px-6">
        <div
          ref={ref}
          className="opacity-0 translate-y-6 transition-all duration-700 ease-out"
        >
          <div
            className="text-[12.5px] tracking-[0.06em] text-[var(--text-dim)] flex items-center gap-2 mb-[14px]"
            style={{ fontFamily: "var(--mono)", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}
          >
            <span className="text-[var(--teal)] font-bold">$</span>
            <span
              className="w-[7px] h-[7px] rounded-full inline-block"
              style={{ background: "var(--coral)", boxShadow: "0 0 8px 2px var(--coral)" }}
            />
            ./why-choose-zenlabs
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
            {brochureCompare.headline}
          </h2>

          <div className="glass-panel rounded-[10px] overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse" style={{ fontFamily: "var(--mono)", fontSize: "13.5px" }}>
                <thead>
                  <tr className="glass-panel-header">
                    <th className="px-4 py-3 text-[var(--text-dim)] font-normal"> </th>
                    <th className="px-4 py-3 text-[var(--text-dim)]">Typical Training</th>
                    <th className="px-4 py-3 text-[var(--teal)]">Zenlabs</th>
                  </tr>
                </thead>
                <tbody>
                  {brochureCompare.rows.map((row) => (
                    <tr key={row.label} className="border-t" style={{ borderColor: "var(--line)" }}>
                      <td className="px-4 py-3 text-[var(--text-dim)]">{row.label}</td>
                      <td className="px-4 py-3 text-[var(--text-dim)]">{row.typical}</td>
                      <td className="px-4 py-3 text-[var(--text)] font-semibold">{row.zenlabs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="readability-box mb-6">
            <h3
              className="glow-heading !text-[17px] mb-3"
            >
              {brochureCompare.subhead}
            </h3>
            <p className="glow-body max-w-[720px] mb-3">
              {brochureCompare.description}
            </p>
            <p className="glow-body max-w-[720px] mb-3">
              {brochureCompare.outcome}
            </p>
            <p
              className="text-[14px] text-[var(--gold)] mb-0"
              style={{ fontFamily: "var(--mono)" }}
            >
              {brochureCompare.tagline}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
