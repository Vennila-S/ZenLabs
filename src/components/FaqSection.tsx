"use client";

import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    q: "No false promises",
    a: "We're a training provider, not a placement agency. If what you want is to get genuinely skilled, end to end, this is the right place — and it comes with a 100% money-back guarantee on the learning itself. If what you want is a guaranteed job on the other side, we're not the right partner for that promise. We teach you how to fish. Finding the water is on you.",
  },
];

export default function FaqSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [openIdx, setOpenIdx] = useState<number>(0);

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
      id="faq"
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
            ./the-honest-part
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
            Do you offer job or placement guarantees?
          </h2>

          {faqs.map((faq, i) => (
            <div
              key={i}
              className="glass-panel rounded-[10px] mb-3 last:mb-0 overflow-hidden"
            >
              <div
                className="py-5 px-5 cursor-pointer flex justify-between items-center font-semibold text-[15.5px]"
                style={{
                  fontFamily: "var(--mono)",
                  textShadow: "0 3px 16px rgba(0,0,0,0.85)",
                }}
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
              >
                {faq.q}
                <span
                  className="text-[20px] transition-transform duration-[250ms]"
                  style={{
                    color: "var(--gold)",
                    transform: openIdx === i ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
              </div>
              <div
                className="overflow-hidden transition-all duration-300 px-5"
                style={{
                  maxHeight: openIdx === i ? "400px" : "0px",
                  paddingBottom: openIdx === i ? "20px" : "0px",
                }}
              >
                {openIdx === i && (
                  <div className="readability-box text-[15px] text-[var(--text-dim)] mb-0">
                    {faq.a}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
