"use client";

import IntroTerminal from "@/components/IntroTerminal";
import AboutSection from "@/components/AboutSection";
import LocationSection from "@/components/LocationSection";
import BrochureTracksSection from "@/components/BrochureTracksSection";
import TracksSection from "@/components/TracksSection";
import PricingSection from "@/components/PricingSection";
import CompareSection from "@/components/CompareSection";
import InternshipSection from "@/components/InternshipSection";
import FaqSection from "@/components/FaqSection";
import HoursSection from "@/components/HoursSection";
import IsoSection from "@/components/IsoSection";
import BenefitsSection from "@/components/BenefitsSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";

export default function TrainingSite() {
  return (
    <div className="content-over-video" style={{ position: "relative" }}>
      <IntroTerminal />
      <AboutSection />
      <LocationSection />
      <BrochureTracksSection />
      <TracksSection />
      <PricingSection />
      <CompareSection />
      <InternshipSection />
      <BenefitsSection />
      <FaqSection />
      <HoursSection />
      <IsoSection />
      <CaseStudiesSection />
      <ContactSection />
      <SiteFooter />
    </div>
  );
}
