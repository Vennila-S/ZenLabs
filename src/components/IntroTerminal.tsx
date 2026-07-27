"use client";

import { useEffect, useRef, useState } from "react";
import { useVideoSession } from "@/contexts/VideoSessionContext";

const messages = [
  "Hey — I'm sure you've reached zenlabs.dev to explore the trainings we offer.",
  "Let me walk you through everything, one thing at a time.",
  "First up, you're probably wondering: where are we located?",
];

const CHAR_MS = 28;
const LINE_PAUSE_MS = 520;

export default function IntroTerminal() {
  const { contentReady } = useVideoSession();
  const [lines, setLines] = useState<{ text: string; done: boolean }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [allDone, setAllDone] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!contentReady || startedRef.current) return;
    startedRef.current = true;

    let cancelled = false;
    let messageIndex = 0;

    setLines([]);
    setIsTyping(true);
    setAllDone(false);

    async function typeLine() {
      if (cancelled || messageIndex >= messages.length) {
        if (!cancelled) {
          setIsTyping(false);
          setAllDone(true);
        }
        return;
      }

      const msg = messages[messageIndex]!;
      setLines((prev) => [...prev, { text: "", done: false }]);

      for (let ci = 0; ci <= msg.length; ci++) {
        if (cancelled) return;
        await new Promise<void>((res) => setTimeout(res, CHAR_MS));
        setLines((prev) => {
          const next = [...prev];
          next[next.length - 1] = { text: msg.slice(0, ci), done: false };
          return next;
        });
      }

      setLines((prev) => {
        const next = [...prev];
        next[next.length - 1] = { text: msg, done: true };
        return next;
      });

      messageIndex += 1;
      await new Promise<void>((res) => setTimeout(res, LINE_PAUSE_MS));
      await typeLine();
    }

    const startDelay = window.setTimeout(() => {
      void typeLine();
    }, 400);

    return () => {
      cancelled = true;
      window.clearTimeout(startDelay);
    };
  }, [contentReady]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [lines, isTyping]);

  const showCursor = isTyping || allDone;

  return (
    <section
      id="hero"
      className="content-over-video min-h-screen flex flex-col justify-center py-[88px] border-b border-[rgba(42,49,64,0.7)] relative"
    >
      <div className="max-w-[920px] mx-auto px-6 w-full">
        <div className="glass-chip flex items-center justify-between mb-[30px] rounded-[10px] px-5 py-3">
          <div>
            <div
              className="font-bold text-[20px] tracking-[-0.02em] text-[var(--text)] leading-none"
              style={{ fontFamily: "var(--mono)" }}
            >
              zen<span style={{ color: "var(--gold)" }}>labs</span>.dev
            </div>
            <div
              className="text-[11px] text-[var(--text-dim)] mt-1"
              style={{ fontFamily: "var(--mono)" }}
            >
              From Tutorial Hell to Production Code
            </div>
          </div>
          <div
            className="text-[12.5px] tracking-[0.06em] text-[var(--text-dim)] flex items-center gap-2"
            style={{ fontFamily: "var(--mono)" }}
          >
            <span
              className="w-[7px] h-[7px] rounded-full inline-block"
              style={{ background: "var(--teal)", boxShadow: "0 0 8px 2px var(--teal)" }}
            />
            session: live
          </div>
        </div>

        <div className="glass-panel-strong rounded-[10px] overflow-hidden">
          <div className="glass-panel-header flex items-center gap-[6px] px-[14px] py-[10px]">
            <span className="w-[10px] h-[10px] rounded-full bg-[#ff5f57]" />
            <span className="w-[10px] h-[10px] rounded-full bg-[#febc2e]" />
            <span className="w-[10px] h-[10px] rounded-full bg-[#28c840]" />
            <span
              className="ml-2 text-[12px] text-[var(--text-dim)]"
              style={{ fontFamily: "var(--mono)" }}
            >
              zenlabs — welcome.sh
            </span>
          </div>

          <div
            ref={containerRef}
            className="px-6 py-[22px] text-[14.5px] text-[var(--text-dim)] min-h-[220px]"
            style={{ fontFamily: "var(--mono)", fontSize: "clamp(15px, 2.4vw, 19px)" }}
          >
            {lines.map((line, i) => (
              <p
                key={i}
                className="mb-[14px] last:mb-0"
                style={{ color: i === 0 ? "var(--text)" : undefined }}
              >
                {line.text}
                {showCursor && i === lines.length - 1 && (
                  <span
                    className="inline-block w-2 bg-[var(--gold)] animate-blink ml-[1px]"
                    style={{ height: "1em", verticalAlign: "text-bottom" }}
                  />
                )}
              </p>
            ))}
            {lines.length === 0 && isTyping && (
              <span
                className="inline-block w-2 bg-[var(--gold)] animate-blink"
                style={{ height: "1em", verticalAlign: "text-bottom" }}
              />
            )}
          </div>
        </div>

        <div
          className={`glass-chip text-center mt-[34px] rounded-[10px] px-4 py-3 text-[12px] tracking-[0.04em] text-[var(--text-dim)] transition-opacity duration-500 ${
            allDone ? "opacity-100" : "opacity-0"
          }`}
          style={{ fontFamily: "var(--mono)" }}
        >
          scroll to continue the session
          <span className="block mt-2 animate-bob">↓</span>
        </div>
      </div>
    </section>
  );
}
