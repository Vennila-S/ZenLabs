"use client";

import { Plus } from "lucide-react";
import { motion } from "motion/react";
import "./HeroLanding.css";

const EASE = [0.16, 1, 0.3, 1] as const;

const VIDEO_URL = "/hero-hand.mp4";
const VIDEO_FALLBACK =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4";

function LogoIcon() {
  return (
    <svg
      className="hero-logo-icon"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect x="4" y="10" width="16" height="5" rx="2.5" fill="#000" transform="rotate(-35 12 12.5)" />
      <rect x="4" y="10" width="16" height="5" rx="2.5" fill="#000" transform="rotate(35 12 12.5)" />
    </svg>
  );
}

function GridDotsIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden className="hero-grid-icon">
      <circle cx="4" cy="4" r="1.5" fill="#000" />
      <circle cx="12" cy="4" r="1.5" fill="#000" />
      <circle cx="4" cy="12" r="1.5" fill="#000" />
      <circle cx="12" cy="12" r="1.5" fill="#000" />
    </svg>
  );
}

export default function HeroLanding() {
  return (
    <section className="hero" id="home-hero">
      {/* Background video */}
      <div className="hero-video-outer">
        <motion.div
          className="hero-video-wrap"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: EASE }}
        >
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src={VIDEO_URL} type="video/mp4" />
            <source src={VIDEO_FALLBACK} type="video/mp4" />
          </video>
        </motion.div>
      </div>

      {/* Navbar */}
      <motion.nav
        className="hero-nav"
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="hero-nav-left">
          <a href="#home-hero" className="hero-brand">
            <LogoIcon />
            <span className="hero-brand-text">NeuralKinetics</span>
          </a>

          <button type="button" className="hero-menu-btn">
            <span className="hero-menu-icon">
              <Plus size={12} strokeWidth={3} color="#000" />
            </span>
            <span>Menu</span>
          </button>

          <div className="hero-tags-pill">
            <span>Advanced Bionics</span>
            <span>Cognitive AI</span>
          </div>
        </div>

        <div className="hero-nav-right">
          <div className="hero-adaptive-pill">
            <span className="hero-adaptive-icon">
              <GridDotsIcon />
            </span>
            <span className="hero-adaptive-label">Adaptive Systems</span>
          </div>
        </div>
      </motion.nav>

      {/* Footer content */}
      <motion.div
        className="hero-footer"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1, ease: EASE }}
      >
        <div className="hero-footer-inner">
          <div className="hero-footer-left">
            <motion.p
              className="hero-subtitle"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8, ease: EASE }}
            >
              <span className="hero-dot" />
              Best digital banking card 2026
            </motion.p>

            <motion.h1
              className="hero-heading"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8, ease: EASE }}
            >
              One Card, Zero
              <br />
              Limits. Worldwide.
            </motion.h1>

            <motion.div
              className="hero-actions"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.8, ease: EASE }}
            >
              <a href="#tracks" className="hero-btn hero-btn-primary">
                See Features
              </a>
              <a href="#intro-terminal" className="hero-btn hero-btn-secondary">
                How It Works
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero-footer-tags"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8, ease: EASE }}
          >
            {["Neuromorphic", "AGI", "Cybernetics"].map((tag) => (
              <span key={tag} className="hero-tag-pill">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
