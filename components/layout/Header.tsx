"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ChevronDown, Flame, Wind } from "lucide-react";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" }
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 w-full ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group cursor-pointer focus:outline-none">
              <div className="relative h-10 w-10 flex items-center justify-center bg-[#0B3C5D] rounded-xl text-white shadow-md group-hover:scale-105 transition-transform">
                <Wind className="h-5 w-5 absolute text-[#0077B6] animate-pulse" style={{ transform: "translateY(-4px)" }} />
                <Flame className="h-5 w-5 absolute text-[#FF6B35]" style={{ transform: "translateY(4px)" }} />
              </div>
              <div className="flex flex-col">
                <span className="text-lg md:text-xl font-black text-[#0B3C5D] leading-tight tracking-tight uppercase">
                  Advanced Air
                </span>
                <span className="text-xs font-bold text-[#FF6B35] tracking-widest leading-none uppercase">
                  Systems
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link
                href="/"
                className={`font-semibold text-sm transition-colors hover:text-[#0077B6] ${
                  pathname === "/" ? "text-[#0077B6]" : "text-[#0F172A]"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`font-semibold text-sm transition-colors hover:text-[#0077B6] ${
                  pathname === "/about" ? "text-[#0077B6]" : "text-[#0F172A]"
                }`}
              >
                About
              </Link>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <button
                  className={`flex items-center gap-1 font-semibold text-sm transition-colors hover:text-[#0077B6] cursor-pointer ${
                    pathname.startsWith("/services") ? "text-[#0077B6]" : "text-[#0F172A]"
                  }`}
                >
                  Services
                  <ChevronDown className="h-4 w-4" />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 mt-2 w-72 rounded-2xl bg-white border border-slate-100 shadow-xl py-4 grid grid-cols-1 overflow-hidden z-50"
                    >
                      <div className="px-4 pb-2 mb-2 border-b border-slate-50">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          HVAC Services
                        </span>
                      </div>
                      <div className="max-h-[350px] overflow-y-auto scrollbar-thin">
                        {servicesData.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            className="flex items-center px-4 py-2 hover:bg-[#F8FAFC] transition-colors group"
                          >
                            <div className="h-2 w-2 rounded-full bg-[#0077B6] opacity-0 group-hover:opacity-100 transition-opacity mr-2" />
                            <span className="text-sm font-semibold text-[#0F172A] group-hover:text-[#0077B6] transition-colors">
                              {service.title}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/service-areas"
                className={`font-semibold text-sm transition-colors hover:text-[#0077B6] ${
                  pathname === "/service-areas" ? "text-[#0077B6]" : "text-[#0F172A]"
                }`}
              >
                Service Areas
              </Link>
              <Link
                href="/reviews"
                className={`font-semibold text-sm transition-colors hover:text-[#0077B6] ${
                  pathname === "/reviews" ? "text-[#0077B6]" : "text-[#0F172A]"
                }`}
              >
                Reviews
              </Link>
              <Link
                href="/contact"
                className={`font-semibold text-sm transition-colors hover:text-[#0077B6] ${
                  pathname === "/contact" ? "text-[#0077B6]" : "text-[#0F172A]"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Desktop Call Action */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="flex items-center gap-2 text-sm font-bold text-[#0B3C5D] hover:text-[#0077B6] transition-colors"
              >
                <div className="h-8 w-8 rounded-full bg-[#0B3C5D]/10 flex items-center justify-center text-[#0B3C5D]">
                  <Phone className="h-4 w-4 animate-bounce" />
                </div>
                <span>{siteConfig.phone}</span>
              </a>
              <Button href="/contact" variant="accent" size="sm">
                Schedule Service
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="flex items-center justify-center h-10 w-10 rounded-full bg-[#0B3C5D] text-white shadow-md hover:bg-[#0077B6] transition-colors"
                aria-label="Call Business"
              >
                <Phone className="h-4 w-4" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-center h-10 w-10 rounded-full border border-slate-200 text-[#0F172A] hover:bg-slate-50 transition-colors"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-80 bg-white shadow-2xl z-50 p-6 flex flex-col justify-between overflow-y-auto lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 flex items-center justify-center bg-[#0B3C5D] rounded-lg text-white">
                      <Wind className="h-4 w-4" />
                    </div>
                    <span className="font-extrabold text-[#0B3C5D] uppercase text-sm">
                      Advanced Air
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 text-[#0F172A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`text-base font-bold transition-colors py-2 border-b border-slate-50 ${
                        pathname === link.href ? "text-[#0077B6]" : "text-[#0F172A]"
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}

                  {/* Collapsible Mobile Services */}
                  <div className="py-2 border-b border-slate-50">
                    <button
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="flex w-full items-center justify-between text-base font-bold text-[#0F172A]"
                    >
                      <span>Services</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isDropdownOpen && (
                      <div className="mt-3 pl-3 space-y-2 border-l-2 border-[#0077B6]/20">
                        {servicesData.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            className="block py-1 text-sm font-semibold text-slate-600 hover:text-[#0077B6] transition-colors"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </nav>
              </div>

              <div className="border-t border-slate-100 pt-6 mt-6 flex flex-col gap-4">
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="flex items-center gap-3 justify-center p-3 rounded-2xl bg-[#0B3C5D]/5 text-[#0B3C5D] font-bold text-sm"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {siteConfig.phone}</span>
                </a>
                <Button href="/contact" variant="accent" className="w-full">
                  Schedule Service
                </Button>
                <div className="text-center">
                  <span className="text-xs text-slate-400 font-medium">
                    License {siteConfig.license} | Licensed & Insured
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
