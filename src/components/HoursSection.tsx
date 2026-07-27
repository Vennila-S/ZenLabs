"use client";

import { useEffect, useRef } from "react";

export default function HoursSection() {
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
      id="hours"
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
            ./logistics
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
            Timing &amp; payment
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[18px]">
            <div className="glass-panel rounded-[10px] p-[22px]">
              <span
                className="block text-[12px] mb-[10px]"
                style={{ fontFamily: "var(--mono)", color: "var(--teal)" }}
              >
                WORKING HOURS
              </span>
              Monday – Friday, 9 AM – 6 PM. Come learn on your own schedule — half day or full day,
              your call.
              <br />
              <br />
              <span
                className="block text-[12px] mb-[10px]"
                style={{ fontFamily: "var(--mono)", color: "var(--teal)" }}
              >
                WEEKEND BATCHES
              </span>
              10 AM – 4 PM, for those who can only make weekends.
            </div>

            <div className="glass-panel rounded-[10px] p-[22px]">
              <span
                className="block text-[12px] mb-[10px]"
                style={{ fontFamily: "var(--mono)", color: "var(--teal)" }}
              >
                PAYMENT
              </span>
              No EMI — but we keep it simple: pay 50% upfront, the rest the following month.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
