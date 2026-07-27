"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import {
  brochureCapstoneNote,
  brochureServicesMeta,
  brochureTracks,
  trackCourseImages,
} from "@/lib/brochure";

const brochureTrackImages: Record<(typeof brochureTracks)[number]["id"], string> = {
  frontend: trackCourseImages.frontend,
  backend: trackCourseImages.backend,
  fullstack: trackCourseImages.fullstack,
  mobile: trackCourseImages.mobile,
};

export default function BrochureTracksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const track = brochureTracks[active];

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
      id="services"
      className="py-[88px] border-b relative"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="max-w-[920px] mx-auto px-6">
        <div
          ref={ref}
          className="opacity-0 translate-y-6 transition-all duration-700 ease-out"
        >
          <div className="readability-box mb-7">
            <div className="glow-eyebrow flex items-center gap-2 mb-[14px]">
              <span className="glow-teal font-bold">$</span>
              <span
                className="w-[7px] h-[7px] rounded-full inline-block"
                style={{ background: "var(--teal)", boxShadow: "0 0 8px 2px var(--teal)" }}
              />
              ./our-services
            </div>

            <h2 className="glow-heading mb-[14px]">Inside Zenlabs — Our Services</h2>

            <p className="glow-body mb-3 max-w-[720px]">
              Industry-led learning tracks for frontend, backend, full-stack, and mobile paths —
              mapped to the exact 2026 hiring stack, backed by real-time production internships
              and senior engineer mentorship.
            </p>
            <p className="glow-body max-w-[720px] text-[var(--text-dim)] mb-0">
              {brochureServicesMeta.introExtra}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-7">
            {brochureServicesMeta.stats.map((stat) => (
              <div key={stat.label} className="services-stat">
                <span className="services-stat__value">{stat.value}</span>
                <span className="services-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {brochureTracks.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(i)}
                className={`track-tab${active === i ? " is-active" : ""}`}
                aria-pressed={active === i}
              >
                Track 0{i + 1}
              </button>
            ))}
          </div>

          <div className="glass-panel-strong rounded-[12px] overflow-hidden border border-white/10">
            <div className="p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="min-w-0 flex-1">
                  <h3
                    className="text-[clamp(1rem,2.2vw,1.25rem)] font-bold text-[var(--text)] mb-2"
                    style={{ fontFamily: "var(--mono)" }}
                  >
                    {track.label}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-md"
                      style={{
                        fontFamily: "var(--mono)",
                        background: "rgba(53,199,165,0.12)",
                        border: "1px solid rgba(53,199,165,0.35)",
                        color: "var(--teal)",
                      }}
                    >
                      <Clock className="w-3 h-3" />
                      {track.duration}
                    </span>
                    <span
                      className="inline-flex items-center text-[11px] px-2.5 py-1 rounded-md text-[var(--text-dim)]"
                      style={{
                        fontFamily: "var(--mono)",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }}
                    >
                      {track.level}
                    </span>
                  </div>
                </div>
                <div className="track-course-image track-course-image--lg">
                  <Image
                    src={brochureTrackImages[track.id]}
                    alt={`${track.label} course`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 120px, 208px"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="readability-box">
                  <p className="text-[13px] mb-2 text-[var(--text-dim)]">
                    <b className="text-[var(--text)]">Stack:</b> {track.stack}
                  </p>
                  <p className="text-[13px] mb-4 text-[var(--text-dim)]">
                    <b className="text-[var(--text)]">Focus:</b> {track.focus}
                  </p>

                  <div className="readability-box__label">What you&apos;ll build</div>
                  <ul className="space-y-1.5">
                    {track.modules.map((mod) => (
                      <li
                        key={mod}
                        className="flex items-start gap-2 text-[13px] text-[var(--text-dim)]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[var(--teal)]" />
                        {mod}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="readability-box flex-1">
                    <div className="readability-box__label">Outcome</div>
                    <p className="text-[14px] sm:text-[15px] text-[var(--text)] font-medium">
                      {track.outcome}
                    </p>
                  </div>

                  <div className="readability-box">
                    <div className="readability-box__label !text-[var(--teal)]">Includes</div>
                    <div className="flex flex-wrap gap-2">
                      {track.highlights.map((h) => (
                        <span
                          key={h}
                          className="text-[11px] px-2 py-1 rounded-md text-[var(--text)]"
                          style={{
                            fontFamily: "var(--mono)",
                            background: "rgba(100,206,251,0.1)",
                            border: "1px solid rgba(100,206,251,0.22)",
                          }}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 readability-box text-[13px] mb-0" style={{ fontFamily: "var(--mono)" }}>
            {brochureCapstoneNote}
          </p>
        </div>
      </div>
    </section>
  );
}
