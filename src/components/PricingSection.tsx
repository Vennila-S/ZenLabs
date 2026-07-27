"use client";

import { useEffect, useRef } from "react";

const prices = [
  { tag: "FRONT END", amt: "₹17,500", dur: "2 months", custom: false },
  { tag: "BACKEND", amt: "₹17,500", dur: "2 months", custom: false },
  { tag: "FULL STACK", amt: "₹30,000", dur: "4 months", custom: false },
  { tag: "MOBILE APP", amt: "₹17,500", dur: "2 months", custom: false },
  { tag: "IOT", amt: "₹30,000", dur: "4 months", custom: false },
  { tag: "AI INTEGRATION", amt: "Let's talk", dur: "custom scope", custom: true },
];

export default function PricingSection() {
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
      id="pricing"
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
            ./pricing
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
            What do we charge?
          </h2>

          <div className="readability-box mb-6">
            <p className="glow-body max-w-[640px] mb-0">
              Choose your engineering path. All tracks include mentorship, production access, and a
              deployed portfolio.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {prices.map((p) => (
              <div
                key={p.tag}
                className="glass-panel rounded-[10px] p-[22px] transition-all duration-[250ms] relative overflow-hidden cursor-default group hover:-translate-y-1 hover:border-[var(--gold)]"
              >
                <div
                  className="text-[11px] tracking-[0.05em] text-[var(--text-dim)]"
                  style={{ fontFamily: "var(--mono)" }}
                >
                  {p.tag}
                </div>
                <div
                  className="font-bold my-[10px] mb-1"
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: p.custom ? "18px" : "26px",
                    color: p.custom ? "var(--gold)" : "var(--text)",
                  }}
                >
                  {p.amt}
                </div>
                <div
                  className="text-[12.5px]"
                  style={{ fontFamily: "var(--mono)", color: "var(--teal)" }}
                >
                  {p.dur}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
