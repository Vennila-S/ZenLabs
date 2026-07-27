"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { trackCourseImages } from "@/lib/brochure";

const tracks = [
  {
    id: "frontend" as const,
    label: "Front End",
    dur: "2 months",
    items: [
      "HTML5 semantic markup & accessibility basics",
      "CSS3 — Flexbox, Grid, responsive layouts",
      "JavaScript (ES6+) — the parts you actually use",
      "React.js — components, hooks, state",
      "Consuming REST APIs from the front end",
      "Git & GitHub — real branching workflow",
      "Deploying a live site",
      "Client-style capstone project",
    ],
  },
  {
    id: "backend" as const,
    label: "Backend",
    dur: "2 months",
    items: [
      "Node.js & Express fundamentals",
      "REST API design & routing",
      "Databases — MySQL & MongoDB",
      "Authentication & JWT sessions",
      "Middleware, validation & error handling",
      "API testing with Postman",
      "Basic deployment & environment config",
      "Capstone: a backend service from scratch",
    ],
  },
  {
    id: "fullstack" as const,
    label: "Full Stack",
    dur: "4 months",
    items: [
      "Everything in Front End, in depth",
      "Everything in Backend, in depth",
      "MERN stack integration",
      "Authentication & payments end to end",
      "Deployment pipeline for a full app",
      "Git workflow across a real team",
      "Major capstone: production-style application",
    ],
  },
  {
    id: "mobile" as const,
    label: "Mobile App",
    dur: "2 months",
    items: [
      "Cross-platform basics (Flutter / React Native)",
      "Building UI components & navigation",
      "State management for mobile",
      "Connecting to REST APIs",
      "Local storage on device",
      "Preparing a build for the Play Store",
      "Git & version control",
      "Capstone mobile app",
    ],
  },
  {
    id: "iot" as const,
    label: "IoT",
    dur: "4 months",
    items: [
      "Arduino / ESP32 fundamentals",
      "Sensors, actuators & wiring basics",
      "Embedded programming (C / Python)",
      "Cloud connectivity via MQTT",
      "Building an IoT dashboard",
      "Real-time monitoring project",
      "Git & documentation practice",
      "Capstone: a working connected device",
    ],
  },
  {
    id: "ai" as const,
    label: "AI Integration",
    dur: "custom",
    items: [
      "Working with LLM & AI APIs",
      "Prompt design for real product features",
      "Integrating AI into web & mobile apps",
      "Data handling basics for AI features",
      "Testing & guardrails for AI output",
      "Capstone: an AI-powered feature, shipped",
    ],
  },
];

export default function TracksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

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

  const track = tracks[active];

  return (
    <section
      id="tracks"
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
              ./training-options
            </div>

            <h2 className="glow-heading mb-[14px]">What do we train you in?</h2>

            <p className="glow-body max-w-[640px] mb-0">
              Front End, Backend, Full Stack, Mobile App, IoT, and AI Integration. Pick a tab —
              here&apos;s exactly what&apos;s covered in each.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-[26px]">
            {tracks.map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`track-tab${active === i ? " is-active" : ""}`}
                aria-pressed={active === i}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="glass-panel-strong rounded-[10px] overflow-hidden border border-white/10">
            <div className="glass-panel-header flex flex-wrap items-center gap-x-3 gap-y-1 px-[14px] py-[10px]">
              <div className="flex items-center gap-[6px] min-w-0">
                <span className="w-[10px] h-[10px] rounded-full bg-[#ff5f57]" />
                <span className="w-[10px] h-[10px] rounded-full bg-[#febc2e]" />
                <span className="w-[10px] h-[10px] rounded-full bg-[#28c840]" />
                <span
                  className="ml-2 text-[12px] text-[var(--text-dim)] truncate"
                  style={{ fontFamily: "var(--mono)" }}
                >
                  {track.id}/curriculum.md
                </span>
              </div>
              <div
                className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12px] md:ml-auto"
                style={{ fontFamily: "var(--mono)" }}
              >
                <span className="font-bold text-[var(--text)]">{track.label}</span>
                <span className="text-[var(--teal)]">duration: {track.dur}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div
                className="track-course-image-full border-b md:border-b-0 md:border-r"
                style={{ borderColor: "var(--line)" }}
              >
                <Image
                  src={trackCourseImages[track.id]}
                  alt={`${track.label} course`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 460px"
                />
              </div>

              <ul className="p-[26px] list-none readability-box !rounded-none">
                {track.items.map((item, i) => (
                  <li
                    key={i}
                    className="text-[14.5px] text-[var(--text-dim)] py-[9px] pl-[26px] relative border-b last:border-b-0 border-dashed"
                    style={{ borderColor: "var(--line)" }}
                  >
                    <span
                      className="absolute left-0 font-bold"
                      style={{ fontFamily: "var(--mono)", color: "var(--teal)" }}
                    >
                      +
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
