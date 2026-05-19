"use client";

import React from "react";
import { MapPin, Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function ServiceAreas() {
  return (
    <section className="bg-[#F8FAFC] py-16 md:py-24 border-b border-slate-100 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <Badge variant="secondary" className="px-3 py-1">
            Local Service Map
          </Badge>
          <h2 className="text-3xl md:text-4xl font-black text-[#0B3C5D] tracking-tight uppercase max-w-2xl leading-tight">
            Our Highlands County Service Areas
          </h2>
          <p className="text-slate-500 text-sm md:text-base font-medium max-w-xl">
            We provide fast, reliable HVAC dispatch across Sebring and adjacent municipalities. Wherever you are in Highlands County, our teams are close by.
          </p>
        </div>

        {/* Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {siteConfig.serviceAreas.map((area, index) => (
            <Card key={index} className="border border-slate-150 shadow-sm hover:border-[#0077B6] duration-355 flex flex-col justify-between rounded-2xl bg-white group hover:shadow-md transition-all">
              <CardContent className="p-6 flex flex-col gap-4 text-left">
                {/* Location Marker Pin */}
                <div className="h-10 w-10 rounded-xl bg-[#0077B6]/10 text-[#0077B6] flex items-center justify-center shrink-0 border border-[#0077B6]/5 group-hover:bg-[#0077B6] group-hover:text-white transition-colors duration-300">
                  <MapPin className="h-5 w-5" />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-black text-[#0B3C5D] leading-tight group-hover:text-[#0077B6] transition-colors uppercase">
                    {area.name}, FL
                  </h3>
                  <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                    {area.description}
                  </p>
                </div>
              </CardContent>

              {/* Action Call Grid */}
              <div className="px-6 pb-6 pt-0 border-t border-slate-50 mt-2 flex flex-col gap-3">
                <div className="flex items-center gap-2 mt-4 text-[#FF6B35]">
                  <ShieldCheck className="h-4.5 w-4.5 shrink-0" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                    24/7 Rapid Response
                  </span>
                </div>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="inline-flex items-center justify-between text-xs font-bold text-[#0B3C5D] hover:text-[#FF6B35] transition-colors group-hover:underline"
                >
                  <span>CALL LOCAL TEAM</span>
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </Card>
          ))}
        </div>

        {/* Global Dispatch Note */}
        <div className="mt-12 bg-white rounded-3xl p-6 border border-slate-150 shadow-sm text-center max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="h-10 w-10 bg-[#FF6B35]/10 text-[#FF6B35] rounded-full flex items-center justify-center shrink-0">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-[#0B3C5D]">
                Don't See Your Town Listed?
              </span>
              <span className="text-slate-400 text-xs font-medium">
                We regularly dispatch standby HVAC trucks throughout the surrounding rural Highlands County.
              </span>
            </div>
          </div>
          <a
            href="/service-areas"
            className="inline-flex items-center gap-1 text-xs font-extrabold text-[#0077B6] hover:text-[#0B3C5D] transition-colors shrink-0 cursor-pointer"
          >
            <span>VIEW ALL COVERAGE AREAS</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
