"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Calendar } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MobileStickyCall() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 200px
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          className="fixed bottom-0 left-0 right-0 z-40 lg:hidden p-3 bg-white/90 backdrop-blur-lg border-t border-slate-200 shadow-[0_-8px_30px_rgb(0,0,0,0.12)] flex items-center justify-between gap-3 px-4"
        >
          {/* Company Brief */}
          <div className="flex flex-col">
            <span className="text-[10px] font-extrabold uppercase text-[#FF6B35] tracking-wider leading-none">
              Need Quick Help?
            </span>
            <span className="text-xs font-bold text-[#0B3C5D] mt-1">
              Advanced Air Systems
            </span>
          </div>

          {/* Action Call Button */}
          <div className="flex gap-2 shrink-0">
            <a
              href="/contact"
              className="flex items-center gap-1.5 px-4 py-2.5 bg-[#0B3C5D]/10 hover:bg-[#0B3C5D]/20 text-[#0B3C5D] font-bold rounded-full text-xs transition-colors"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Book</span>
            </a>
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#FF6B35] hover:bg-[#E0531E] text-white font-extrabold rounded-full text-xs shadow-md transition-all active:scale-95 animate-pulse"
            >
              <Phone className="h-3.5 w-3.5 fill-current" />
              <span>Call Now</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
