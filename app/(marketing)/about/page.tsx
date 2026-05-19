import React from "react";
import { Metadata } from "next";
import { ShieldCheck, Heart, Award, CheckSquare, Phone, Calendar, Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "About Our Company | Sebring FL HVAC Experts",
  description: `Learn more about Advanced Air Systems. We are Sebring's trusted, locally-owned heating and air conditioning company since day one. License #${siteConfig.license}.`,
};

export default function AboutPage() {
  const values = [
    {
      icon: <Heart className="h-6 w-6 text-[#0077B6] fill-current" />,
      title: "Honesty & Authenticity",
      desc: "We prioritize honest diagnostics over quick sales. We only recommend repairs or system replacements that are truly necessary for your comfort."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-[#0077B6]" />,
      title: "Professional Standards",
      desc: "Our technicians undergo background checks and continuous factory training. Every install or repair strictly adheres to local building codes."
    },
    {
      icon: <Award className="h-6 w-6 text-[#FF6B35]" />,
      title: "Quality Craftsmanship",
      desc: "We stand behind our work 100%. If a repair fails or a system doesn't perform to specifications, we will make it right, guaranteed."
    }
  ];

  return (
    <div className="flex flex-col w-full bg-white text-left">
      
      {/* 1. Page Header Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/50 py-16 border-b border-slate-100">
        <div className="absolute top-0 right-0 h-[300px] w-[300px] rounded-full bg-[#0077B6]/5 blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl flex flex-col gap-4">
            <Badge variant="secondary" className="px-3 py-1 self-start">
              Our Identity
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
              About Advanced Air Systems
            </h1>
            <p className="text-slate-600 text-base md:text-lg font-semibold leading-relaxed">
              We are Sebring’s trusted HVAC specialists, dedicated to providing reliable, honest, and high-efficiency heating and cooling solutions for your home and business.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Story Section */}
      <section className="py-16 md:py-24 border-b border-slate-100 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Brand Story */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <h2 className="text-2xl md:text-3xl font-black text-[#0B3C5D] tracking-tight uppercase">
                A History of Trust & Local Care
              </h2>
              
              <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
                Founded with a vision to provide exceptional HVAC care to Highlands County, **Advanced Air Systems** has grown from a single mobile service van to a trusted name in Sebring, Avon Park, and Lake Placid. Despite our expansion, our core operating philosophy has never wavered: treat clients with the respect they deserve.
              </p>
              
              <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
                In Florida, our air conditioners work overtime. We know that when your system breaks, you need immediate support. That is why we maintain fully stocked service vehicles, employ background-checked NATE-certified technicians, and answer our emergency dispatch line live 24/7.
              </p>

              <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed font-semibold text-[#0B3C5D]">
                "Every customer deserves an honest diagnosis, a fair upfront price, and a system built to last."
              </p>
            </div>

            {/* Right Column: Key Stats panel */}
            <div className="lg:col-span-5 w-full">
              <div className="bg-[#F8FAFC] rounded-3xl p-6 md:p-8 border border-slate-100 shadow-sm">
                <div className="flex flex-col gap-6">
                  
                  {/* Stat Item 1 */}
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-[#FF6B35] shadow-sm border border-slate-100">
                      <Star className="h-5 w-5 fill-current" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xl font-extrabold text-[#0B3C5D]">4.9 Star Rating</span>
                      <span className="text-slate-400 text-xs font-semibold">Over 180+ verified local client reviews in Sebring.</span>
                    </div>
                  </div>

                  {/* Stat Item 2 */}
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-[#0077B6] shadow-sm border border-slate-100">
                      <CheckSquare className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xl font-extrabold text-[#0B3C5D]">FL License: {siteConfig.license}</span>
                      <span className="text-slate-400 text-xs font-semibold">Fully licensed, bonded, and insured state HVAC operator.</span>
                    </div>
                  </div>

                  {/* Stat Item 3 */}
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-[#0077B6] shadow-sm border border-slate-100">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xl font-extrabold text-[#0B3C5D]">NATE-Certified Teams</span>
                      <span className="text-slate-400 text-xs font-semibold">Technicians undergo continuous factory and safety training.</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="bg-[#F8FAFC] py-16 md:py-24 border-b border-slate-100 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center gap-3 mb-16">
            <Badge variant="accent" className="px-3 py-1">
              Our Principles
            </Badge>
            <h2 className="text-2xl md:text-3xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
              Our Core Operating Values
            </h2>
            <p className="text-slate-500 text-sm md:text-base font-medium max-w-md">
              We hold ourselves to a higher standard of technical execution and client relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, idx) => (
              <Card key={idx} className="bg-white border border-slate-100 rounded-2xl shadow-sm">
                <CardContent className="p-6 md:p-8 flex flex-col gap-4 text-left">
                  <div className="h-12 w-12 rounded-xl bg-[#0077B6]/5 flex items-center justify-center text-[#0077B6] shrink-0 border border-[#0077B6]/5">
                    {v.icon}
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B3C5D] tracking-tight uppercase">
                    {v.title}
                  </h3>
                  <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed mt-1">
                    {v.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Certifications Banner */}
      <section className="bg-white py-16 border-b border-slate-100 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B3C5D] text-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col gap-2 text-center md:text-left">
              <span className="text-[#FF6B35] font-black text-xs uppercase tracking-widest">
                Professional Credentials
              </span>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight">
                Fully Certified & Bonded Florida HVAC Contractor
              </h3>
              <p className="text-slate-300 text-sm max-w-xl">
                We strictly adhere to OSHA, EPA, and NATE parameters. Your home is always protected, safe, and insured.
              </p>
            </div>
            <div className="flex flex-col text-left md:text-right shrink-0">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                Active License
              </span>
              <span className="text-2xl font-black text-white mt-1">
                {siteConfig.license}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className="py-16 md:py-20 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-[#0B3C5D] uppercase tracking-tight">
              Ready to Experience the Advanced Difference?
            </h2>
            <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
              Contact our live dispatcher or schedule your repair visit online. We guarantee flat-rates, honest tech diagnostics, and comfortable air.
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
