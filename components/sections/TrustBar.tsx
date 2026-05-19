"use client";

import React from "react";
import { Star, ShieldAlert, Award, ThumbsUp } from "lucide-react";
import { siteConfig } from "@/config/site";

export function TrustBar() {
  const pillars = [
    {
      icon: <Star className="h-6 w-6 text-[#FF6B35] fill-current" />,
      title: "4.9 Google Rating",
      subtitle: `${siteConfig.reviewsCount}+ Local Reviews`
    },
    {
      icon: <ShieldAlert className="h-6 w-6 text-[#0077B6]" />,
      title: "24/7 Emergency Service",
      subtitle: "Fast Response Dispatch"
    },
    {
      icon: <Award className="h-6 w-6 text-[#0077B6]" />,
      title: "Licensed & Insured",
      subtitle: `License #${siteConfig.license}`
    },
    {
      icon: <ThumbsUp className="h-6 w-6 text-[#0077B6]" />,
      title: "100% Guarantee",
      subtitle: "Satisfaction Promised"
    }
  ];

  return (
    <section className="bg-white py-10 border-b border-slate-100 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F8FAFC] rounded-3xl p-6 md:p-8 border border-slate-50 shadow-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 divide-y divide-slate-100 lg:divide-y-0 lg:divide-x divide-slate-200">
            {pillars.map((p, idx) => (
              <div
                key={idx}
                className={`flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left ${
                  idx > 1 ? "pt-6 lg:pt-0" : "pt-0"
                } ${idx > 0 && idx % 2 === 0 ? "pt-6 lg:pt-0" : ""} ${
                  idx > 0 ? "lg:pl-8" : ""
                }`}
              >
                <div className="h-12 w-12 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0 border border-slate-100">
                  {p.icon}
                </div>
                <div className="flex flex-col">
                  <span className="text-[#0B3C5D] font-extrabold text-sm md:text-base leading-tight">
                    {p.title}
                  </span>
                  <span className="text-slate-500 text-xs font-semibold mt-1">
                    {p.subtitle}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
