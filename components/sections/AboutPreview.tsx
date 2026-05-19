"use client";

import React from "react";
import { ArrowRight, Star, Heart, CheckSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export function AboutPreview() {
  const stats = [
    { label: "Google Rating", value: "4.9 ★" },
    { label: "Verified Reviews", value: `${siteConfig.reviewsCount}+` },
    { label: "Emergency Dispatch", value: "24/7" },
    { label: "Florida HVAC License", value: siteConfig.license }
  ];

  return (
    <section className="bg-white py-16 md:py-24 border-b border-slate-100 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Story & Details */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-3">
              <Badge variant="default" className="px-3 py-1 self-start">
                Our Company Story
              </Badge>
              <h2 className="text-3xl md:text-4xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
                Honest Service, Quality Comfort for Highlands County
              </h2>
            </div>
            
            <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
              At **Advanced Air Systems**, we've built our reputation on one fundamental rule: do the right thing for the customer. We've served homeowners and businesses throughout Sebring, Avon Park, Lake Placid, and Highlands County with professional, honest, and high-efficiency heating and cooling services.
            </p>
            
            <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
              We know how stressful air conditioner breakdowns are in Florida's climate. That is why we hire and train only the most professional technicians, stock our trucks to solve most repairs on the first visit, and offer 24/7 live dispatch support. We treat your home like our own, always leaving it spotless and standing behind our craftsmanship 100%.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              <li className="flex items-center gap-2.5 text-[#0F172A] text-sm font-semibold">
                <div className="h-5.5 w-5.5 rounded-full bg-[#0B3C5D]/10 text-[#0B3C5D] flex items-center justify-center shrink-0">
                  <Heart className="h-3.5 w-3.5 fill-current" />
                </div>
                <span>Locally Owned & Managed</span>
              </li>
              <li className="flex items-center gap-2.5 text-[#0F172A] text-sm font-semibold">
                <div className="h-5.5 w-5.5 rounded-full bg-[#0B3C5D]/10 text-[#0B3C5D] flex items-center justify-center shrink-0">
                  <CheckSquare className="h-3.5 w-3.5" />
                </div>
                <span>100% Upfront Quotes Only</span>
              </li>
            </ul>

            <div className="mt-4">
              <Button href="/about" variant="primary" className="w-full sm:w-auto">
                <span>Learn More About Us</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right Column: Premium Metric Block */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-[#F8FAFC] rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm relative">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((s, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-5 border border-slate-50 shadow-sm flex flex-col items-center text-center justify-center gap-2"
                  >
                    <span className="text-2xl md:text-3xl font-black text-[#0B3C5D]">
                      {s.value}
                    </span>
                    <span className="text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-wider">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Trust Badge panel */}
              <div className="bg-[#0B3C5D] text-white rounded-2xl p-5 mt-6 flex items-center gap-4 border border-slate-700">
                <div className="h-10 w-10 bg-white/10 rounded-xl flex items-center justify-center text-[#FF6B35]">
                  <Star className="h-5 w-5 fill-current" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-[#FF6B35] uppercase tracking-wider">
                    Customer Centered
                  </span>
                  <span className="text-sm font-extrabold tracking-tight mt-0.5">
                    Sebring's Trusted HVAC Brand
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
