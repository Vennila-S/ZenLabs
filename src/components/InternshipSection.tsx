"use client";

import { useEffect, useRef } from "react";

import { brochureInternshipNote } from "@/lib/brochure";

const internships = [
  { tag: "INTERNSHIP · 1 MONTH", amt: "₹5,000", note: "Get a real taste of production engineering." },
  { tag: "INTERNSHIP · 2 MONTHS", amt: "₹9,000", note: "Go deeper into sprints, reviews, and deployments." },
  { tag: "INTERNSHIP · 3 MONTHS", amt: "₹12,000", note: "The full build cycle — from first commit to shipped feature." },
  { tag: "FINAL YEAR PROJECT", amt: "₹10,000", note: "2 months — mentor-guided capstone." },
];

export default function InternshipSection() {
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
      id="internship"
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
              style={{ background: "var(--teal)", boxShadow: "0 0 8px 2px var(--teal)" }}
            />
            ./internships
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
            Internships &amp; final-year projects
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-[26px]">
            {internships.map((p) => (
              <div
                key={p.tag}
                className="glass-panel rounded-[10px] p-[22px] transition-all duration-[250ms] hover:-translate-y-1 hover:border-[var(--gold)]"
              >
                <div
                  className="text-[11px] tracking-[0.05em] text-[var(--text-dim)]"
                  style={{ fontFamily: "var(--mono)" }}
                >
                  {p.tag}
                </div>
                <div
                  className="font-bold text-[26px] mt-[10px] mb-2"
                  style={{ fontFamily: "var(--mono)" }}
                >
                  {p.amt}
                </div>
                <p className="text-[12.5px] text-[var(--text-dim)] leading-snug">{p.note}</p>
              </div>
            ))}
          </div>

          {/* Mentor card */}
          <div className="flex gap-5 flex-wrap mt-[26px]">
            <div className="readability-box flex-1 min-w-[220px]">
              <div className="readability-box__label">How it works</div>
              <p className="text-[14.5px] text-[var(--text-dim)] mb-0">
                {brochureInternshipNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
