"use client";

import React from "react";
import { Phone, Calendar, Star, Wind } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="bg-white py-16 md:py-24 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-[#0B3C5D] to-[#0077B6] rounded-3xl p-8 md:p-16 text-white text-center shadow-xl border border-slate-700 overflow-hidden">
          
          {/* Background overlay shapes */}
          <div className="absolute top-0 right-0 h-64 w-64 bg-white/5 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 h-48 w-48 bg-[#FF6B35]/10 rounded-full blur-2xl -z-10" />

          <div className="flex flex-col items-center gap-6 relative">
            {/* Local Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full border border-white/20">
              <Star className="h-4 w-4 text-[#FF6B35] fill-current animate-pulse" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Sebring's Trusted HVAC Experts
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight uppercase max-w-3xl">
              Need Fast HVAC Service in Sebring?
            </h2>

            {/* Subtext */}
            <p className="text-slate-200 text-sm md:text-base font-medium max-w-xl leading-relaxed">
              Whether you need a quick emergency AC repair, routine preventative tune-up, or a full high-efficiency system replacement, our professional local technicians are ready to help.
            </p>

            <div className="h-[1px] bg-white/10 w-full max-w-md my-2" />

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-white text-[#0B3C5D] font-extrabold rounded-full hover:bg-slate-100 transition-colors shadow-md text-sm cursor-pointer w-full sm:w-auto active:scale-98 shrink-0"
              >
                <Phone className="h-4 w-4 fill-current" />
                <span>Call Now: {siteConfig.phone}</span>
              </a>
              <Button href="/contact" variant="accent" size="lg" className="w-full sm:w-auto">
                <Calendar className="h-4.5 w-4.5" />
                <span>Request Free Estimate</span>
              </Button>
            </div>

            {/* Bottom credentials */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 text-xs text-slate-300 font-semibold mt-4">
              <span>Licensed & Insured</span>
              <span className="h-3 w-[1px] bg-white/25 hidden sm:inline" />
              <span>FL License: {siteConfig.license}</span>
              <span className="h-3 w-[1px] bg-white/25 hidden sm:inline" />
              <span>24/7 Live Emergency Support</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
