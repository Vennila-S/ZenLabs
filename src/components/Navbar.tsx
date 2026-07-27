"use client";

import { useState } from "react";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About Us", href: "#about" },
  { label: "Programs", href: "#services" },
  { label: "Mentors", href: "#internship" },
  { label: "Benefits", href: "#benefits" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 glass-nav-bar"
      style={{ fontFamily: "var(--font-inter), sans-serif" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-[22px] flex items-center justify-between relative">
        {/* Logo */}
        <div className="flex items-center gap-[10px] text-white font-semibold text-[15px]">
          <span className="w-[26px] h-[26px] rounded-full border-2 border-white/80 flex items-center justify-center shrink-0">
            <span className="w-[10px] h-[10px] rounded-full bg-white block" />
          </span>
          DesignPro{" "}
          <span className="font-normal ml-[2px]" style={{ color: "var(--text-dim)" }}>
            · Zenlabs
          </span>
        </div>

        {/* Desktop pill nav */}
        <div className="glass-nav-pill items-center gap-6 rounded-full px-[22px] py-[10px] hidden lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/80 text-[13.5px] no-underline hover:text-white transition-colors whitespace-nowrap"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-white/80 text-[13.5px] no-underline hover:text-white transition-colors whitespace-nowrap flex items-center gap-[5px]"
          >
            Contact us
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>

        {/* Burger */}
        <button
          className="lg:hidden text-white glass-chip rounded-lg px-[10px] py-2 text-base cursor-pointer"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="lg:hidden glass-nav-mobile absolute top-[60px] left-6 right-6 flex flex-col gap-4 rounded-xl p-5 z-50">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/80 text-[13.5px] no-underline hover:text-white transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-white/80 text-[13.5px] no-underline hover:text-white transition-colors flex items-center gap-[5px]"
            onClick={() => setOpen(false)}
          >
            Contact us
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      )}
    </nav>
  );
}
