"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Facebook, Linkedin, Map, Wind, Flame, Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const popularServices = servicesData.slice(0, 6);

  return (
    <footer className="bg-[#0F172A] text-white pt-16 pb-8 border-t border-slate-800 w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top Callout Banner */}
        <div className="bg-[#0B3C5D] rounded-3xl p-8 md:p-12 shadow-xl border border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <span className="text-[#FF6B35] font-black text-xs uppercase tracking-widest">
              Available 24/7 For Emergencies
            </span>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
              Need Fast, Reliable HVAC Service?
            </h3>
            <p className="text-slate-300 text-sm max-w-xl">
              We stand ready to solve your heating & cooling emergencies in Sebring, FL and surrounding areas. Get immediate comfort now.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto shrink-0">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-[#0B3C5D] font-bold rounded-full hover:bg-slate-100 transition-colors shadow-md text-sm cursor-pointer"
            >
              <Phone className="h-4 w-4" />
              <span>{siteConfig.phone}</span>
            </a>
            <Button href="/contact" variant="accent" size="lg">
              Book Appointment
            </Button>
          </div>
        </div>

        {/* Core Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-slate-850">
          
          {/* Company Brief */}
          <div className="flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="h-9 w-9 flex items-center justify-center bg-[#0B3C5D] rounded-lg text-white shadow-md">
                <Wind className="h-4 w-4 text-[#0077B6]" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-black leading-tight uppercase tracking-tight">
                  Advanced Air
                </span>
                <span className="text-[10px] font-bold text-[#FF6B35] tracking-widest leading-none uppercase">
                  Systems
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Sebring's premier heating, ventilation, and air conditioning specialists. We deliver fast responses, honest pricing, and professional service.
            </p>
            <div className="flex items-center gap-1.5 text-[#FF6B35]">
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <Star className="h-4 w-4 fill-current" />
              <span className="text-xs font-bold text-slate-300 ml-1">
                4.9 Google Star Rating
              </span>
            </div>
            <div className="text-slate-400 text-xs font-medium border-l-2 border-[#FF6B35] pl-3 py-1">
              Licensed & Insured <br />
              Florida License: {siteConfig.license}
            </div>
          </div>

          {/* Popular Services */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300">
              Our HVAC Services
            </h4>
            <ul className="flex flex-col gap-2.5">
              {popularServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-400 hover:text-[#0077B6] text-sm font-medium transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300">
              Useful Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              <li>
                <Link href="/" className="text-slate-400 hover:text-[#0077B6] text-sm font-medium transition-colors">
                  Home Page
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-[#0077B6] text-sm font-medium transition-colors">
                  About Our Company
                </Link>
              </li>
              <li>
                <Link href="/service-areas" className="text-slate-400 hover:text-[#0077B6] text-sm font-medium transition-colors">
                  Our Service Areas
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-slate-400 hover:text-[#0077B6] text-sm font-medium transition-colors">
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-[#0077B6] text-sm font-medium transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300">
              Contact Details
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-[#0077B6] shrink-0 mt-0.5" />
                <span className="text-slate-400 text-sm leading-relaxed">
                  {siteConfig.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#0077B6] shrink-0" />
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="text-slate-400 hover:text-[#0077B6] text-sm font-bold transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#0077B6] shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-slate-400 hover:text-[#0077B6] text-sm font-medium transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="h-5 w-5 text-[#0077B6] shrink-0 mt-0.5" />
                <div className="flex flex-col text-xs text-slate-400 gap-1 font-medium">
                  {siteConfig.hours.map((h, i) => (
                    <span key={i}>
                      <strong className="text-slate-300 font-semibold">{h.days}:</strong> {h.time}
                    </span>
                  ))}
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 mt-4 text-xs text-slate-400 font-medium">
          <div>
            &copy; {currentYear} {siteConfig.name}. All Rights Reserved. | Designed for Local Search Dominance.
          </div>
          
          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href={siteConfig.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-full border border-slate-800 hover:border-[#0077B6] hover:bg-[#0B3C5D]/10 flex items-center justify-center transition-colors text-slate-400 hover:text-white"
              aria-label="Facebook Profile"
            >
              <Facebook className="h-4.5 w-4.5" />
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-full border border-slate-800 hover:border-[#0077B6] hover:bg-[#0B3C5D]/10 flex items-center justify-center transition-colors text-slate-400 hover:text-white"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href={siteConfig.socials.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-full border border-slate-800 hover:border-[#0077B6] hover:bg-[#0B3C5D]/10 flex items-center justify-center transition-colors text-slate-400 hover:text-white"
              aria-label="Google Maps Listing"
            >
              <Map className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
