"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, X } from "lucide-react";
import Link from "next/link";

export function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400 && !isDismissed) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDismissed]);

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDismissed(true);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 180 }}
          className="fixed bottom-8 right-8 z-40 hidden lg:flex items-center"
        >
          <Link
            href="/contact"
            className="flex items-center gap-3 bg-[#0B3C5D] hover:bg-[#0077B6] text-white pl-5 pr-6 py-4 rounded-full shadow-[0_10px_30px_rgba(11,60,93,0.3)] border border-slate-700/30 group transition-all cursor-pointer relative focus:outline-none"
          >
            <div className="h-10 w-10 bg-[#FF6B35] rounded-full flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform shrink-0">
              <FileText className="h-5 w-5" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold text-[#FF6B35] uppercase tracking-wider leading-none">
                Estimate Tool
              </span>
              <span className="text-sm font-extrabold tracking-tight mt-1">
                Get Free HVAC Quote
              </span>
            </div>
            
            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute -top-1 -right-1 h-5 w-5 bg-white border border-slate-200 text-slate-500 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors shadow-sm cursor-pointer"
              aria-label="Dismiss Badge"
            >
              <X className="h-3 w-3" />
            </button>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
