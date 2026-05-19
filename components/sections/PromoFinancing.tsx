"use client";

import React from "react";
import { DollarSign, Percent, Gift, ChevronRight, CheckSquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function PromoFinancing() {
  return (
    <section className="bg-white py-16 md:py-24 border-b border-slate-100 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <Badge variant="accent" className="px-3 py-1">
            Offers & Financing
          </Badge>
          <h2 className="text-3xl md:text-4xl font-black text-[#0B3C5D] tracking-tight uppercase max-w-2xl leading-tight">
            Special HVAC Promotions & Smart Financing
          </h2>
          <p className="text-slate-500 text-sm md:text-base font-medium max-w-xl">
            We make keeping your home comfortable affordable. Take advantage of our seasonal HVAC savings coupons or explore our flexible financing programs.
          </p>
        </div>

        {/* Core Offers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          
          {/* Column 1: Active Coupons */}
          <Card className="border border-slate-150 shadow-md relative overflow-hidden rounded-3xl flex flex-col justify-between">
            <div className="absolute top-0 left-0 right-0 h-2 bg-[#FF6B35]" />
            
            <CardContent className="p-8 flex flex-col gap-6 text-left">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-[#FF6B35]/10 text-[#FF6B35] flex items-center justify-center shrink-0 border border-[#FF6B35]/5">
                  <Gift className="h-6 w-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Limited Time Coupons
                  </span>
                  <h3 className="text-xl font-extrabold text-[#0B3C5D] tracking-tight">
                    Seasonal HVAC Savings
                  </h3>
                </div>
              </div>

              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                Save big on your next cooling or heating service. Simply mention these promotions when booking or show them to your diagnostic technician.
              </p>

              {/* Coupons List */}
              <div className="flex flex-col gap-4 mt-2">
                
                {/* Coupon 1 */}
                <div className="p-4 bg-[#F8FAFC] border border-dashed border-slate-200 rounded-2xl flex items-center justify-between gap-4">
                  <div className="flex flex-col text-left">
                    <span className="text-base font-extrabold text-[#0B3C5D]">
                      $50 OFF Diagnostic AC Repair
                    </span>
                    <span className="text-slate-400 text-xs font-medium mt-0.5">
                      Valid on any residential air conditioning repair service.
                    </span>
                  </div>
                  <div className="shrink-0 bg-[#FF6B35]/10 text-[#FF6B35] font-black text-xs px-3 py-1.5 rounded-xl border border-[#FF6B35]/5 tracking-wider uppercase">
                    SAVE50
                  </div>
                </div>

                {/* Coupon 2 */}
                <div className="p-4 bg-[#F8FAFC] border border-dashed border-slate-200 rounded-2xl flex items-center justify-between gap-4">
                  <div className="flex flex-col text-left">
                    <span className="text-base font-extrabold text-[#0B3C5D]">
                      $150 OFF New Whole-House Purifiers
                    </span>
                    <span className="text-slate-400 text-xs font-medium mt-0.5">
                      Applicable to REME HALO or premium UV systems.
                    </span>
                  </div>
                  <div className="shrink-0 bg-[#FF6B35]/10 text-[#FF6B35] font-black text-xs px-3 py-1.5 rounded-xl border border-[#FF6B35]/5 tracking-wider uppercase">
                    CLEANAIR
                  </div>
                </div>

              </div>
            </CardContent>

            <div className="px-8 pb-8 pt-0 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-slate-50 mt-4 pt-4">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                * Coupons cannot be combined with other offers.
              </span>
              <Button href="/contact" variant="primary" size="sm" className="w-full sm:w-auto">
                <span>Claim Offer Now</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </Card>

          {/* Column 2: Smart Financing Options */}
          <Card className="border border-slate-150 shadow-md relative overflow-hidden rounded-3xl flex flex-col justify-between">
            <div className="absolute top-0 left-0 right-0 h-2 bg-[#0077B6]" />

            <CardContent className="p-8 flex flex-col gap-6 text-left">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-[#0077B6]/10 text-[#0077B6] flex items-center justify-center shrink-0 border border-[#0077B6]/5">
                  <Percent className="h-6 w-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Smart Financing Plans
                  </span>
                  <h3 className="text-xl font-extrabold text-[#0B3C5D] tracking-tight">
                    Flexible Payment Solutions
                  </h3>
                </div>
              </div>

              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                Investing in a high-efficiency AC system replacement shouldn't strain your savings. With approved credit, enjoy comfortable monthly payments tailored to you.
              </p>

              <ul className="flex flex-col gap-3.5 mt-2">
                <li className="flex items-start gap-3">
                  <div className="h-5.5 w-5.5 rounded-full bg-[#0077B6]/10 text-[#0077B6] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckSquare className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-bold text-[#0F172A]">
                      Low APR & Special Payment Plans
                    </span>
                    <span className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                      Enjoy low APR terms with approved credit, making upgrades simple.
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="h-5.5 w-5.5 rounded-full bg-[#0077B6]/10 text-[#0077B6] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckSquare className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-bold text-[#0F172A]">
                      Fast Approval Decisions
                    </span>
                    <span className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                      Our modern lending partners provide approval decisions in minutes.
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="h-5.5 w-5.5 rounded-full bg-[#0077B6]/10 text-[#0077B6] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckSquare className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-bold text-[#0F172A]">
                      Maximize Utility Efficiency Today
                    </span>
                    <span className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                      Offset your monthly finance payments directly with the savings from your new high-efficiency AC.
                    </span>
                  </div>
                </li>
              </ul>
            </CardContent>

            <div className="px-8 pb-8 pt-0 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-slate-50 mt-4 pt-4">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                * Financing subject to credit approval terms.
              </span>
              <Button href="/contact?subject=Financing" variant="secondary" size="sm" className="w-full sm:w-auto">
                <span>Check Financing Eligibility</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </Card>

        </div>

      </div>
    </section>
  );
}
