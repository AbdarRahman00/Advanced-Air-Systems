import React from "react";
import { Metadata } from "next";
import { Star, Quote, Phone, Calendar, Heart, ShieldCheck } from "lucide-react";
import { testimonialsData, Testimonial } from "@/data/testimonials";
import { siteConfig } from "@/config/site";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Verified Customer Reviews | Advanced Air Systems",
  description: `Read verified local client reviews for Advanced Air Systems in Sebring, FL. Discover why we carry a perfect 4.9-star average score across Highlands County.`,
};

export default function ReviewsPage() {
  return (
    <div className="flex flex-col w-full bg-white text-left">
      
      {/* 1. Page Header Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/50 py-16 border-b border-slate-100">
        <div className="absolute top-0 right-0 h-[300px] w-[300px] rounded-full bg-[#0077B6]/5 blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl flex flex-col gap-4">
            <Badge variant="secondary" className="px-3 py-1 self-start">
              Client Feedback
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
              Customer Reviews
            </h1>
            <p className="text-slate-600 text-base md:text-lg font-semibold leading-relaxed">
              Discover why Sebring homeowners and businesses continuously choose Advanced Air Systems for their heating and air conditioning diagnostics, repairs, and installations.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Rating Breakdown Summary */}
      <section className="py-12 border-b border-slate-100 w-full bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F8FAFC] rounded-3xl p-6 md:p-10 border border-slate-100 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Score card */}
              <div className="md:col-span-4 text-center md:border-r border-slate-200 md:pr-8 flex flex-col items-center justify-center gap-3">
                <span className="text-5xl md:text-6xl font-black text-[#0B3C5D]">
                  {siteConfig.googleRating}
                </span>
                <div className="flex items-center text-[#FF6B35]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 fill-current shrink-0" />
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Average Google Rating
                </span>
              </div>

              {/* Stats and leave review CTA */}
              <div className="md:col-span-8 flex flex-col md:pl-8 gap-4 text-center md:text-left justify-center">
                <h3 className="text-xl font-extrabold text-[#0B3C5D] tracking-tight">
                  Sebring's Highly Recommended Comfort Team
                </h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-xl">
                  With over **{siteConfig.reviewsCount} verified reviews**, our dedication to flat-rates, honest technical assessments, and same-day scheduling makes us Sebring's top choice.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-center md:justify-start mt-2">
                  <a
                    href={siteConfig.socials.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-[#FF6B35] hover:bg-[#E0531E] text-white font-extrabold rounded-full text-xs shadow-md transition-all active:scale-95 cursor-pointer shrink-0"
                  >
                    <Heart className="h-4 w-4 fill-current" />
                    <span>Leave a Google Review</span>
                  </a>
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-white border-2 border-[#0B3C5D] text-[#0B3C5D] font-bold rounded-full text-xs hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call Local Support</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 3. Testimonials Grid */}
      <section className="py-16 md:py-24 border-b border-slate-100 w-full bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonialsData.map((t: Testimonial) => (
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
        </div>
      </section>

      {/* 4. Final CTA */}
      <section className="py-16 md:py-20 w-full bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-[#0B3C5D] uppercase tracking-tight">
              Ready to Book Your Same-Day HVAC Tune-Up?
            </h2>
            <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
              Experience the fast, friendly, and honest comfort service that keeps our Sebring neighbors highly satisfied. Upfront pricing and expert techs guaranteed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full mt-2">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#FF6B35] hover:bg-[#E0531E] text-white font-extrabold rounded-full text-sm shadow-md transition-all active:scale-98 cursor-pointer w-full sm:w-auto"
              >
                <Phone className="h-4.5 w-4.5" />
                <span>Call Now: {siteConfig.phone}</span>
              </a>
              <Button href="/contact" variant="outline" size="lg" className="w-full sm:w-auto">
                <Calendar className="h-4.5 w-4.5" />
                <span>Book Service Online</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
