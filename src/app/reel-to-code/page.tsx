import type { Metadata } from "next";
import { brand, publicAssets } from "@/lib/brand";

export const metadata: Metadata = {
  title: `${brand.name} — ${brand.motionTagline}`,
  description: "Zenlabs turns your ideas into cinematic motion in seconds.",
  openGraph: {
    title: `${brand.name} — ${brand.motionTagline}`,
    description: "Zenlabs turns your ideas into cinematic motion in seconds.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.motionTagline}`,
    description: "Zenlabs turns your ideas into cinematic motion in seconds.",
  },
};

export default function ReelToCodePage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 py-16 gap-10">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-emerald-200 to-emerald-500 bg-clip-text text-transparent">
          {brand.name}
        </h1>
        <p className="mt-4 text-lg md:text-xl text-neutral-300">
          {brand.motionTagline}. Turn a single prompt into a cinematic scene.
        </p>
      </div>
      <div className="w-full max-w-4xl rounded-2xl overflow-hidden ring-1 ring-emerald-500/20 shadow-[0_0_120px_rgba(16,185,129,0.25)]">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-auto block"
        >
          <source src={publicAssets.promoVideo} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
