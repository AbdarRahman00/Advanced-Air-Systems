"use client";

import React from "react";
import { HelpCircle, ArrowRight } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";

export function FAQSection() {
  const homeFaqs = [
    {
      id: "faq-1",
      trigger: "How often should I change my air filters in Sebring, FL?",
      content: "For optimal airflow and air purity, we recommend changing standard 1-inch filters every 30 to 60 days. In Florida, due to continuous AC cycles and high humidity, dust and mold spores can build up quickly. If you have pets or suffer from asthma, monthly filter replacements are highly recommended."
    },
    {
      id: "faq-2",
      trigger: "What should I do if my air conditioner starts blowing warm air?",
      content: "If your AC is blowing warm air: first, verify your thermostat is set to 'Cool' and 'Auto' (not 'On'). Second, check your air filter to ensure it's not clogged. Third, inspect your outdoor condenser unit to see if it's running. If these elements are fine, you may have a low refrigerant level or a failed compressor. Turn the system off to prevent damage and call us immediately."
    },
    {
      id: "faq-3",
      trigger: "Is it really necessary to schedule twice-a-year HVAC maintenance?",
      content: "Yes, absolutely! Regular bi-annual tune-ups keep your manufacturer parts warranty valid, lower your monthly electricity bill by maintaining peak energy efficiency, and prevent up to 80% of sudden emergency summer breakdowns. Our multi-point cleaning and check-up keep minor issues from becoming costly repairs."
    },
    {
      id: "faq-4",
      trigger: "How many years does a typical air conditioning system last in Florida?",
      content: "In Highlands County's humid, salty air, a typical residential air conditioning system has a reliable lifespan of 10 to 15 years. Regular professional maintenance can help push your system toward the 15-year mark, while neglected systems often fail completely around 8 to 10 years."
    },
    {
      id: "faq-5",
      trigger: "What is a heat pump and how does it heat my home in winter?",
      content: "A heat pump is a standard air conditioner that features a reversing valve. In summer, it extracts heat from your indoor air and pumps it outdoors to cool your rooms. In winter, it reverses the process, extracting thermal energy from the outdoor air and pumping it inside. It is by far the most efficient heating system for Florida's climate."
    }
  ];

  return (
    <section className="bg-[#F8FAFC] py-16 md:py-24 border-b border-slate-100 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading brief & CTA */}
          <div className="lg:col-span-4 flex flex-col gap-5 text-left lg:sticky lg:top-24">
            <Badge variant="secondary" className="px-3 py-1 self-start">
              Faqs Database
            </Badge>
            <h2 className="text-3xl md:text-4xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
              Have questions about your heating & cooling equipment? Explore answers to popular HVAC queries from our Sebring repair experts.
            </p>
            <div className="mt-2">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0077B6] hover:text-[#0B3C5D] transition-colors"
              >
                <span>ASK A DIFFERENT QUESTION</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Accordion collapsible */}
          <div className="lg:col-span-8 w-full">
            <Accordion items={homeFaqs} />
          </div>

        </div>
      </div>
    </section>
  );
}
