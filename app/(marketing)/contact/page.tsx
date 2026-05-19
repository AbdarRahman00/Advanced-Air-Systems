import React, { Suspense } from "react";
import { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, Star, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/forms/ContactForm";
import { Badge } from "@/components/ui/Badge";


export const metadata: Metadata = {
  title: "Contact Us | HVAC Same-Day Repair Sebring FL",
  description: `Get in touch with Advanced Air Systems. Call (863) 385-2665 for fast same-day AC diagnostics or emergency HVAC repairs in Sebring, FL. Upfront flat rates.`,
};

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full bg-white text-left">
      
      {/* 1. Page Header Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/50 py-16 border-b border-slate-100">
        <div className="absolute top-0 right-0 h-[300px] w-[300px] rounded-full bg-[#0077B6]/5 blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl flex flex-col gap-4">
            <Badge variant="secondary" className="px-3 py-1 self-start">
              Reach Our Desk
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
              Contact Advanced Air Systems
            </h1>
            <p className="text-slate-600 text-base md:text-lg font-semibold leading-relaxed">
              We stand ready to solve your heating & cooling needs 24/7. Call our live dispatch desk or request a guaranteed flat-rate estimate below.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Form & Info Section */}
      <section className="py-16 md:py-24 border-b border-slate-100 w-full bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Business Details & Google Map */}
            <div className="lg:col-span-5 flex flex-col gap-8 text-left">
              
              {/* Core Details */}
              <div className="flex flex-col gap-6">
                <h3 className="text-xl font-extrabold text-[#0B3C5D] tracking-tight uppercase">
                  Business Directory
                </h3>

                <ul className="flex flex-col gap-4">
                  <li className="flex gap-4">
                    <div className="h-10 w-10 bg-[#0077B6]/5 text-[#0077B6] rounded-xl flex items-center justify-center shrink-0 border border-[#0077B6]/5">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col text-slate-500 text-sm font-semibold">
                      <span className="text-[#0F172A] font-extrabold text-sm uppercase">Office Address</span>
                      <span className="mt-1 leading-relaxed">{siteConfig.address}</span>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <div className="h-10 w-10 bg-[#0077B6]/5 text-[#0077B6] rounded-xl flex items-center justify-center shrink-0 border border-[#0077B6]/5">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col text-slate-500 text-sm font-semibold">
                      <span className="text-[#0F172A] font-extrabold text-sm uppercase">Call Dispatch</span>
                      <a
                        href={`tel:${siteConfig.phoneRaw}`}
                        className="mt-1 text-[#0077B6] hover:underline font-extrabold text-base transition-colors"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <div className="h-10 w-10 bg-[#0077B6]/5 text-[#0077B6] rounded-xl flex items-center justify-center shrink-0 border border-[#0077B6]/5">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col text-slate-500 text-sm font-semibold">
                      <span className="text-[#0F172A] font-extrabold text-sm uppercase">Service Email</span>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="mt-1 hover:text-[#0077B6] transition-colors"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <div className="h-10 w-10 bg-[#0077B6]/5 text-[#0077B6] rounded-xl flex items-center justify-center shrink-0 border border-[#0077B6]/5">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div className="flex flex-col text-slate-500 text-sm font-semibold">
                      <span className="text-[#0F172A] font-extrabold text-sm uppercase">Operational Hours</span>
                      <div className="flex flex-col text-xs mt-1 gap-1 text-slate-500 font-semibold">
                        {siteConfig.hours.map((h, i) => (
                          <span key={i}>
                            <strong className="text-slate-700 font-bold">{h.days}:</strong> {h.time}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Embedded Google Map */}
              <div className="flex flex-col gap-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Our Service Coordinates
                </span>
                <div className="w-full h-[280px] rounded-3xl overflow-hidden shadow-sm border border-slate-150">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3550.046101150495!2d-81.44555349999999!3d27.4965319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88dc57778b8849bf%3A0xe5a36378e9fbfb6b!2s316+Maple+Ave%2C+Sebring%2C+FL+33870!5e0!3m2!1sen!2sus!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Advanced Air Systems Location Map"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 w-full">
              <Suspense fallback={
                <div className="bg-white rounded-3xl p-8 border border-slate-150 shadow-sm flex items-center justify-center min-h-[450px]">
                  <div className="flex flex-col items-center gap-3">
                    <span className="text-sm font-semibold text-slate-400">Loading Form...</span>
                  </div>
                </div>
              }>
                <ContactForm />
              </Suspense>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Credentials highlights */}
      <section className="bg-[#F8FAFC] py-12 w-full text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-slate-500 text-xs font-semibold uppercase tracking-wider">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#0077B6]" />
              <span>Florida HVAC License: {siteConfig.license}</span>
            </span>
            <span className="flex items-center gap-2">
              <Star className="h-5 w-5 text-[#FF6B35] fill-current" />
              <span>4.9 Stars Average Google Rating</span>
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#0077B6]" />
              <span>Fully Bonded & Insured Operator</span>
            </span>
          </div>
        </div>
      </section>

    </div>
  );
}
