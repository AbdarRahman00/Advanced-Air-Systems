"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, ShieldCheck, CheckCircle2, Phone, Calendar, ArrowRight, Wind } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const [formData, setFormData] = useState({
    service: "",
    zip: "",
    urgency: "Normal"
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.service || !formData.zip) return;
    setSubmitted(true);
    setTimeout(() => {
      // Redirect to contact or trigger modal
      window.location.href = `/contact?service=${encodeURIComponent(formData.service)}&zip=${formData.zip}&urgency=${formData.urgency}`;
    }, 1000);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/50 pt-8 pb-16 md:py-24 border-b border-slate-100">
      
      {/* Decorative Blur Spheres */}
      <div className="absolute top-0 right-0 h-[400px] w-[400px] rounded-full bg-[#0077B6]/5 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-[#FF6B35]/5 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Trust details, Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            
            {/* Rating Tag */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex self-start items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-100 shadow-sm"
            >
              <div className="flex items-center text-[#FF6B35]">
                <Star className="h-4 w-4 fill-current" />
                <span className="text-xs font-black ml-1 text-[#0F172A]">4.9</span>
              </div>
              <span className="h-3 w-[1px] bg-slate-200" />
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                Sebring's Top HVAC Choice
              </span>
            </motion.div>

            {/* Main Bold Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-[#0B3C5D] tracking-tight leading-[1.05] uppercase"
            >
              Fast & Reliable <br />
              <span className="text-[#0077B6]">HVAC Services</span> <br />
              in Sebring, FL
            </motion.h1>

            {/* Subheadline focused on local trust */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-xl"
            >
              {`${siteConfig.description} Rest easy knowing our factory-trained technicians deliver honest, professional, and guaranteed comfort solutions.`}
            </motion.p>

            {/* Trust Bullet Items */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-2"
            >
              <div className="flex items-center gap-2 text-slate-700 text-sm font-semibold">
                <CheckCircle2 className="h-5 w-5 text-[#0077B6]" />
                <span>Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 text-sm font-semibold">
                <ShieldCheck className="h-5 w-5 text-[#0077B6]" />
                <span>NATE-Certified Techs</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 text-sm font-semibold">
                <Wind className="h-5 w-5 text-[#FF6B35] animate-pulse" />
                <span>Same-Day Response</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center gap-4 mt-4"
            >
              <Button href="/contact" variant="accent" size="lg" className="w-full sm:w-auto">
                <Calendar className="h-4.5 w-4.5" />
                <span>Schedule Service</span>
              </Button>
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-[#0B3C5D] text-[#0B3C5D] font-bold rounded-full hover:bg-slate-50 transition-colors w-full sm:w-auto text-sm cursor-pointer shadow-sm"
              >
                <Phone className="h-4 w-4" />
                <span>Call {siteConfig.phone}</span>
              </a>
            </motion.div>

          </div>

          {/* Right Column: Premium Estimation Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 w-full"
          >
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-[0_15px_40px_rgba(15,23,42,0.06)] relative">
              
              {/* Promo Badge inside the form card */}
              <div className="absolute -top-3.5 right-6 bg-[#FF6B35] text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-md animate-bounce">
                $50 OFF REPAIR
              </div>

              <div className="flex flex-col gap-1 mb-6 border-b border-slate-150 pb-4">
                <span className="text-xs font-extrabold uppercase text-[#0077B6] tracking-wider">
                  Quick Estimate Pathway
                </span>
                <h2 className="text-xl font-extrabold text-[#0B3C5D] tracking-tight">
                  Need an HVAC Quote?
                </h2>
                <p className="text-slate-400 text-xs font-medium mt-1">
                  Tell us what you need. Receive a rapid diagnostic quote from our local Sebring technicians.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-[#0077B6]/10 flex items-center justify-center text-[#0077B6] animate-bounce">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B3C5D]">Estimate Request Sent!</h3>
                  <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                    Redirecting you to our contact portal to finalize your scheduling details. Hang tight!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {/* Select Service */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="hero-service" className="text-xs font-bold text-slate-700">
                      Select Required Service *
                    </label>
                    <select
                      id="hero-service"
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700 bg-white focus:outline-none focus:border-[#0077B6] focus:ring-1 focus:ring-[#0077B6]"
                    >
                      <option value="">-- Choose Option --</option>
                      {servicesData.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Zip Code */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="hero-zip" className="text-xs font-bold text-slate-700">
                      Service Zip Code *
                    </label>
                    <input
                      id="hero-zip"
                      type="text"
                      required
                      placeholder="e.g. 33870"
                      pattern="^[0-9]{5}$"
                      maxLength={5}
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#0077B6] focus:ring-1 focus:ring-[#0077B6]"
                    />
                  </div>

                  {/* Urgency */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">
                      Request Urgency
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {["Normal", "Urgent", "Emergency"].map((level) => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setFormData({ ...formData, urgency: level })}
                          className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            formData.urgency === level
                              ? level === "Emergency"
                                ? "bg-red-500 border-red-500 text-white shadow-sm"
                                : "bg-[#0077B6] border-[#0077B6] text-white shadow-sm"
                              : "bg-transparent border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-[#FF6B35] hover:bg-[#E0531E] text-white font-extrabold py-3.5 rounded-xl shadow-md transition-all hover:shadow-lg active:scale-98 cursor-pointer text-sm"
                  >
                    <span>Request Diagnostic Estimate</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  
                  <div className="text-center mt-1">
                    <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                      ✓ Instant Dispatch | 100% Satisfaction Guarantee
                    </span>
                  </div>
                </form>
              )}

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
