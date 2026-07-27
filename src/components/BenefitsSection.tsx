"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { brochureBenefits, siteImages } from "@/lib/brochure";

export default function BenefitsSection() {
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
      id="benefits"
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
            ./benefits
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
            What You Actually Walk Away With
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <ul className="list-none space-y-3">
              {brochureBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="readability-box text-[14.5px] text-[var(--text-dim)] mb-0"
                >
                  <span
                    className="text-[var(--gold)] font-bold mr-2"
                    style={{ fontFamily: "var(--mono)" }}
                  >
                    ✓
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="glass-panel-strong rounded-[10px] overflow-hidden">
              <div className="relative w-full aspect-[4/3] bg-black">
                <Image
                  src={siteImages.benefitsOutcomes}
                  alt="Career outcomes — portfolio, teamwork, and professional growth"
                  fill
                  unoptimized
                  className="object-contain object-center"
                  sizes="(max-width: 920px) 100vw, 460px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
