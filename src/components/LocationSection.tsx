"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { locationPhotos } from "@/lib/brochure";

const AUTO_MS = 4500;

export default function LocationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("opacity-100", "translate-y-0");
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const onSelect = useCallback(() => {
    if (!api) return;
    setActiveIndex(api.selectedScrollSnap());
  }, [api]);

  useEffect(() => {
    if (!api) return;
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  useEffect(() => {
    if (!api) return;
    const timer = window.setInterval(() => {
      if (api.canScrollNext()) api.scrollNext();
      else api.scrollTo(0);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [api]);

  return (
    <section
      id="location"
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
              style={{ background: "var(--gold)", boxShadow: "0 0 8px 2px var(--gold)" }}
            />
            ./where-are-we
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
            Where are we located?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-9 items-center">
            <div className="readability-box">
              <p className="mb-[14px] text-[var(--text-dim)]">
                We&apos;re in{" "}
                <b className="text-[var(--text)]">Sithaiyankottai, Dindigul District</b> — not a
                tech park, not a metro high-rise. A village address, on purpose.
              </p>
              <p className="text-[var(--text-dim)] mb-[10px]">
                This isn&apos;t a stock render — swipe through the actual building, lab, and
                workstations where training happens.
              </p>
              <div
                className="text-[13px]"
                style={{ fontFamily: "var(--mono)", color: "var(--gold)" }}
              >
                📍 Sithaiyankottai, Dindigul District, Tamil Nadu
              </div>
            </div>

            <div className="glass-panel-strong rounded-[10px] overflow-hidden p-3 bg-black">
              <Carousel
                setApi={setApi}
                opts={{ loop: true }}
                className="w-full"
              >
                <CarouselContent className="-ml-0">
                  {locationPhotos.map((photo) => (
                    <CarouselItem key={photo.src} className="pl-0">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-black">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          className="object-cover object-center"
                          sizes="(max-width: 920px) 100vw, 460px"
                        />
                        <span
                          className="absolute top-3 right-3 text-[11px] font-bold px-[10px] py-1 rounded-full tracking-[0.03em] z-10"
                          style={{
                            fontFamily: "var(--mono)",
                            background: "var(--teal)",
                            color: "#000",
                          }}
                        >
                          REAL — not stock
                        </span>
                        <span
                          className="absolute bottom-3 left-3 text-[11px] px-2 py-1 rounded-md z-10"
                          style={{
                            fontFamily: "var(--mono)",
                            background: "rgba(0,0,0,0.72)",
                            color: "var(--text)",
                          }}
                        >
                          {photo.caption}
                        </span>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2 border-white/20 bg-black/70 text-white hover:bg-black/90 disabled:opacity-30" />
                <CarouselNext className="right-2 border-white/20 bg-black/70 text-white hover:bg-black/90 disabled:opacity-30" />
              </Carousel>

              <div className="flex justify-center gap-2 mt-3">
                {locationPhotos.map((photo, i) => (
                  <button
                    key={photo.src}
                    type="button"
                    aria-label={`Show ${photo.caption}`}
                    onClick={() => api?.scrollTo(i)}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: activeIndex === i ? 22 : 8,
                      background:
                        activeIndex === i ? "var(--teal)" : "rgba(255,255,255,0.25)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
