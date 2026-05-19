"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { servicesData, ServiceDetail } from "@/data/services";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

// Helper to render lucide icons dynamically based on name
function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Settings className={className} />;
  return <IconComponent className={className} />;
}

export function ServicesGrid() {
  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 15 } }
  };

  return (
    <section className="bg-white py-16 md:py-24 border-b border-slate-100 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-16">
          <Badge variant="secondary" className="px-3 py-1">
            Core HVAC Expertise
          </Badge>
          <h2 className="text-3xl md:text-4xl font-black text-[#0B3C5D] tracking-tight uppercase max-w-2xl leading-tight">
            Our Premium Heating & Cooling Solutions
          </h2>
          <p className="text-slate-500 text-sm md:text-base font-medium max-w-xl">
            We provide full-spectrum residential and commercial HVAC services in Sebring, FL. Every service is backed by our NATE-certified teams.
          </p>
        </div>

        {/* Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {servicesData.map((service: ServiceDetail) => (
            <motion.div key={service.slug} variants={itemVariants}>
              <Link href={`/services/${service.slug}`} className="block group h-full focus:outline-none">
                <Card className="relative h-full overflow-hidden hover:border-[#0077B6] hover:shadow-[0_12px_30px_rgba(0,119,182,0.08)] group-hover:-translate-y-1.5 duration-300 flex flex-col justify-between cursor-pointer rounded-2xl">
                  
                  {/* Decorative corner accent */}
                  <div className="absolute top-0 right-0 h-16 w-16 bg-[#0077B6]/5 rounded-bl-3xl group-hover:bg-[#0077B6]/15 transition-colors" />

                  <CardContent className="p-6 md:p-8 flex flex-col gap-4">
                    {/* Icon Circle */}
                    <div className="h-12 w-12 rounded-2xl bg-[#0B3C5D]/10 text-[#0B3C5D] group-hover:bg-[#0077B6] group-hover:text-white flex items-center justify-center transition-colors duration-300 shrink-0 border border-[#0B3C5D]/5">
                      <ServiceIcon name={service.iconName} className="h-6 w-6" />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-2">
                      <h3 className="text-lg font-black text-[#0B3C5D] group-hover:text-[#0077B6] transition-colors leading-tight uppercase">
                        {service.title}
                      </h3>
                      <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                        {service.shortDesc}
                      </p>
                    </div>
                  </CardContent>

                  {/* Footer Action link */}
                  <div className="px-6 md:px-8 pb-6 pt-0 border-t border-slate-50 flex items-center justify-between text-xs font-bold text-[#0B3C5D] group-hover:text-[#FF6B35] transition-colors mt-2">
                    <span>LEARN MORE DETAILS</span>
                    <Icons.ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
