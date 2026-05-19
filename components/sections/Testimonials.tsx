"use client";

import React from "react";
import { Star, Quote, ArrowRight } from "lucide-react";
import { testimonialsData, Testimonial } from "@/data/testimonials";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function Testimonials() {
  // Show first 3 reviews on the homepage preview
  const primaryReviews = testimonialsData.slice(0, 3);

  return (
    <section className="bg-white py-16 md:py-24 border-b border-slate-100 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <Badge variant="default" className="px-3 py-1">
            Customer Feedback
          </Badge>
          <h2 className="text-3xl md:text-4xl font-black text-[#0B3C5D] tracking-tight uppercase max-w-2xl leading-tight">
            What Your Neighbors Are Saying
          </h2>
          <p className="text-slate-500 text-sm md:text-base font-medium max-w-xl">
            We take pride in our 4.9-star average. Read honest reviews from residential and commercial clients across Sebring, FL.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {primaryReviews.map((t: Testimonial) => (
            <Card key={t.id} className="border border-slate-150 shadow-sm relative flex flex-col justify-between rounded-2xl bg-white hover:shadow-md duration-300 transition-all">
              <CardContent className="p-6 md:p-8 flex flex-col gap-5 text-left">
                {/* Stars and Quote Mark */}
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center text-[#FF6B35]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-current shrink-0" />
                    ))}
                  </div>
                  <Quote className="h-7 w-7 text-slate-100 shrink-0 fill-current" />
                </div>

                {/* Review Text */}
                <p className="text-slate-650 text-xs md:text-sm font-medium leading-relaxed italic">
                  "{t.comment}"
                </p>

                {/* Reviewer Details */}
                <div className="flex flex-col border-t border-slate-50 pt-4 mt-2">
                  <span className="text-sm font-extrabold text-[#0B3C5D]">
                    {t.name}
                  </span>
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-wider">
                    <span>{t.location}</span>
                    <span className="text-[#0077B6]">{t.service}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Read All Link */}
        <div className="text-center mt-12">
          <a
            href="/reviews"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-[#0B3C5D] text-[#0B3C5D] font-bold rounded-full hover:bg-slate-50 transition-colors text-sm shadow-sm cursor-pointer"
          >
            <span>Read All Verified Customer Reviews</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
