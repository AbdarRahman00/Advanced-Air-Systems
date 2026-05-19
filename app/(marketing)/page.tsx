import React from "react";
import { getLocalBusinessSchema } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { PromoFinancing } from "@/components/sections/PromoFinancing";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      {/* Dynamic SEO JSON-LD LocalBusiness Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(getLocalBusinessSchema()) }}
      />

      {/* Structured Homepage Section Layout */}
      <div className="flex flex-col w-full">
        <Hero />
        <TrustBar />
        <ServicesGrid />
        <WhyChooseUs />
        <AboutPreview />
        <PromoFinancing />
        <ServiceAreas />
        <Testimonials />
        <FAQSection />
        <FinalCTA />
      </div>
    </>
  );
}
