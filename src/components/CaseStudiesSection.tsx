"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type CaseStudy = {
  id: string;
  name: string;
  desc: string;
  status: "live" | "wip";
  logo: string;
  logoBg?: "dark" | "muted";
};

const cases: CaseStudy[] = [
  {
    id: "choosemycareer",
    name: "ChooseMyCareer.in",
    desc: "Psychometric career assessment platform helping students map interests to degree paths.",
    status: "live" as const,
    logo: "/images/case-studies/choosemycareer.png",
    logoBg: "muted" as const,
  },
  {
    id: "spacezen",
    name: "SpaceZen",
    desc: "Facility management product streamlining space and maintenance workflows.",
    status: "live" as const,
    logo: "/images/case-studies/spacezen.png",
  },
  {
    id: "ai-vivasayi",
    name: "AI Vivasayi",
    desc: "Smart irrigation & agri-tech solution bringing sensor data to farm decisions.",
    status: "live" as const,
    logo: "/images/case-studies/ai-vivasayi.png",
  },
  {
    id: "daily-drop",
    name: "Daily Drop",
    desc: "An e-commerce platform currently in active development.",
    status: "wip" as const,
    logo: "/images/case-studies/daily-drop.png",
  },
];

export default function CaseStudiesSection() {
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
      id="work"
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
              style={{ background: "var(--teal)", boxShadow: "0 0 8px 2px var(--teal)" }}
            />
            ./our-work
          </div>

          <h2 className="glow-heading mb-[18px]">
            Products we&apos;ve actually shipped
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[18px]">
            {cases.map((c) => (
              <div
                key={c.id}
                className="glass-panel-strong rounded-[10px] overflow-hidden border border-white/10"
              >
                <div
                  className={`relative h-[140px] flex items-center justify-center border-b border-white/10 ${
                    c.logoBg === "dark"
                      ? "bg-black"
                      : c.logoBg === "muted"
                        ? "bg-[#ececee]"
                        : "bg-white/95"
                  }`}
                >
                  <Image
                    src={c.logo}
                    alt={`${c.name} logo`}
                    width={220}
                    height={100}
                    className="object-contain max-h-[100px] w-auto px-6"
                  />
                </div>

                <div className="p-[18px] readability-box !rounded-none !border-0">
                  <h4
                    className="text-[15px] mb-[6px] font-bold text-[var(--text)]"
                    style={{ fontFamily: "var(--mono)" }}
                  >
                    {c.name}
                  </h4>
                  <p className="text-[13.5px] text-[var(--text-dim)]">{c.desc}</p>
                  <span
                    className="inline-block mt-[10px] text-[11px] px-[9px] py-[3px] rounded-xl"
                    style={{
                      fontFamily: "var(--mono)",
                      background:
                        c.status === "live"
                          ? "rgba(53,199,165,0.18)"
                          : "rgba(242,169,59,0.18)",
                      color:
                        c.status === "live" ? "var(--teal)" : "var(--gold)",
                    }}
                  >
                    {c.status === "live" ? "LIVE" : "IN PROGRESS"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
