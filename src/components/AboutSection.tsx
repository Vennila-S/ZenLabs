"use client";

import { useEffect, useRef } from "react";
import { brochureAbout, brochureCapstoneNote } from "@/lib/brochure";

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("opacity-100", "translate-y-0");
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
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
              style={{ background: "var(--gold)", boxShadow: "0 0 8px 2px var(--gold)" }}
            />
            ./about-us
          </div>

          <div className="readability-box mb-8">
            <h2
              className="glow-heading mb-[14px]"
            >
              {brochureAbout.headline}
            </h2>
            <p className="glow-body mb-4 leading-relaxed max-w-[720px]">
              {brochureAbout.intro}
            </p>
            <blockquote
              className="border-l-2 pl-4 italic text-[var(--gold)] mb-0 max-w-[720px]"
              style={{ borderColor: "var(--gold)", fontFamily: "var(--mono)" }}
            >
              &ldquo;{brochureAbout.quote}&rdquo;
            </blockquote>
          </div>

          <p
            className="text-[12px] mb-6 text-[var(--text-dim)]"
            style={{ fontFamily: "var(--mono)", textShadow: "0 2px 12px rgba(0,0,0,0.85)" }}
          >
            A ZenDev Software Technologies Division
          </p>

          <h3
            className="font-bold mb-4 text-[18px]"
            style={{ fontFamily: "var(--mono)", textShadow: "0 2px 16px rgba(0,0,0,0.9)" }}
          >
            What We Believe
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6 list-none">
            {brochureAbout.beliefs.map((belief) => (
              <li
                key={belief}
                className="glass-chip rounded-lg px-4 py-3 text-[14px] text-[var(--text-dim)]"
                style={{ textShadow: "0 2px 12px rgba(0,0,0,0.85)" }}
              >
                <span className="text-[var(--teal)] font-bold mr-2">+</span>
                {belief}
              </li>
            ))}
          </ul>

          <p
            className="text-[13px] text-[var(--text-dim)]"
            style={{ fontFamily: "var(--mono)", textShadow: "0 2px 12px rgba(0,0,0,0.85)" }}
          >
            {brochureCapstoneNote}
          </p>
        </div>
      </div>
    </section>
  );
}
