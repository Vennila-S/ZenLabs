"use client";

import { useEffect, useRef } from "react";
import { brochureContact } from "@/lib/brochure";

export default function ContactSection() {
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
      id="contact"
      className="py-[88px] pb-[60px] relative text-center"
    >
      <div className="max-w-[920px] mx-auto px-6">
        <div
          ref={ref}
          className="glass-panel opacity-0 translate-y-6 transition-all duration-700 ease-out rounded-2xl px-8 py-10 md:px-12 md:py-12"
        >
          <div
            className="text-[12.5px] tracking-[0.06em] text-[var(--text-dim)] flex items-center justify-center gap-2 mb-[14px]"
            style={{ fontFamily: "var(--mono)", textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}
          >
            <span className="text-[var(--teal)] font-bold">$</span>
            <span
              className="w-[7px] h-[7px] rounded-full inline-block"
              style={{ background: "var(--coral)", boxShadow: "0 0 8px 2px var(--coral)" }}
            />
            ./lets-talk
          </div>

          <h2
            className="glow-heading mb-[18px]"
          >
            Ready to Turn &ldquo;Hello World&rdquo; Into a Career?
          </h2>

          <p className="glow-body max-w-[560px] mx-auto mb-2">
            Limited cohorts. High-intensity mentorship. No fluff — just engineering.
          </p>
          <p className="glow-body max-w-[520px] mx-auto text-[var(--text-dim)]">
            Walk in or call us — Sithaiyankottai, Dindigul District.
          </p>

          <a
            href={brochureContact.phoneHref}
            className="glow-cta no-underline mt-6 px-[30px] py-[14px] rounded-lg"
          >
            Call us: {brochureContact.phone}
          </a>

          <div
            className="mt-[18px] text-[14px] text-[var(--text-dim)] space-y-1"
            style={{
              fontFamily: "var(--mono)",
              textShadow: "0 3px 16px rgba(0,0,0,0.85)",
            }}
          >
            <div>
              <a
                href={`https://${brochureContact.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--teal)] hover:underline"
              >
                {brochureContact.website}
              </a>
            </div>
            <div>
              Zenlabs — a {brochureContact.parentCompany} company
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
