"use client";

import React from "react";
import { Clock, Users, Shield, Tag, PhoneCall, Check, Wind, Flame } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/Badge";

export function WhyChooseUs() {
  const benefits = [
    {
      icon: <Clock className="h-6 w-6 text-[#0077B6]" />,
      title: "Fast Response & 24/7 Support",
      desc: "HVAC emergencies don't wait. We provide 24/7 emergency dispatch across Sebring and Highlands County to restore your comfort fast."
    },
    {
      icon: <Users className="h-6 w-6 text-[#0077B6]" />,
      title: "Factory-Trained & NATE-Certified Techs",
      desc: "Our technicians undergo background checks and continuous training. We have the technical expertise to repair all major heating & cooling brands."
    },
    {
      icon: <Tag className="h-6 w-6 text-[#FF6B35]" />,
      title: "Honest Upfront Flat-Rate Pricing",
      desc: "No surprises. We run full diagnostics and provide a detailed flat-rate repair quote before any work starts. No hidden hourly fees."
    },
    {
      icon: <Shield className="h-6 w-6 text-[#0077B6]" />,
      title: "Locally Owned & Trusted Reputation",
      desc: "We live and work right here in Highlands County. Built on local trust, honesty, and a perfect 4.9-star track record from your neighbors."
    }
  ];

  return (
    <section className="bg-[#F8FAFC] py-16 md:py-24 border-b border-slate-100 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Premium Graphic Banner & Trust Badges */}
          <div className="lg:col-span-5 flex flex-col gap-6 w-full">
            <div className="relative bg-[#0B3C5D] text-white rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden border border-slate-800">
              
              {/* Abstract Background shapes */}
              <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-[#0077B6]/15 blur-2xl -z-10" />
              <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-[#FF6B35]/10 blur-xl -z-10" />

              <div className="flex flex-col gap-6 relative">
                <div className="inline-flex self-start px-3 py-1 bg-white/10 rounded-full border border-white/20">
                  <span className="text-xs font-bold text-[#FF6B35] tracking-wider uppercase">
                    Sebring Authorized HVAC Team
                  </span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-tight uppercase">
                  HEATING & COOLING SPECIALLY TAILORED FOR FLORIDA
                </h3>
                
                <p className="text-slate-300 text-sm leading-relaxed">
                  Florida's extreme summer humidity and seasonal heat shifts require specialised HVAC setup. We calibrate systems for maximum dehumidification and cooling efficiency.
                </p>

                <div className="h-[1px] bg-slate-700/60 my-2" />

                {/* Rating Card */}
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 bg-white/10 rounded-2xl border border-white/10 flex items-center justify-center text-[#FF6B35]">
                    <Clock className="h-7 w-7 animate-pulse" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-extrabold tracking-tight">
                      24-Hour Dispatch
                    </span>
                    <span className="text-xs text-[#0077B6] font-bold tracking-wider mt-1 uppercase">
                      Call (863) 385-2665
                    </span>
                  </div>
                </div>

                {/* Check list */}
                <ul className="flex flex-col gap-2.5 mt-2">
                  <li className="flex items-center gap-2.5 text-slate-200 text-sm font-semibold">
                    <div className="h-4 w-4 bg-[#FF6B35]/20 text-[#FF6B35] rounded-full flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3" />
                    </div>
                    <span>100% Satisfaction Guarantee</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-200 text-sm font-semibold">
                    <div className="h-4 w-4 bg-[#FF6B35]/20 text-[#FF6B35] rounded-full flex items-center justify-center shrink-0">
                      <Check className="h-3 w-3" />
                    </div>
                    <span>FL License Number {siteConfig.license}</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>

          {/* Right Column: Key Benefits Detail */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="flex flex-col gap-3">
              <Badge variant="accent" className="px-3 py-1 self-start">
                The Advanced Standard
              </Badge>
              <h2 className="text-3xl md:text-4xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
                Sebring's Top-Rated Heating & Air Conditioning Team
              </h2>
              <p className="text-slate-500 text-sm md:text-base font-medium max-w-xl">
                We believe in delivering superior service without shortcuts. From fast response times to honest quotes, we keep your air comfortable.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 mt-4">
              {benefits.map((b, index) => (
                <div key={index} className="flex gap-4 p-5 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-12 w-12 rounded-xl bg-[#0077B6]/5 flex items-center justify-center text-[#0077B6] shrink-0 border border-[#0077B6]/5">
                    {b.icon}
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-base font-extrabold text-[#0B3C5D] tracking-tight">
                      {b.title}
                    </h4>
                    <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed mt-1">
                      {b.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
