"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface AccordionItem {
  id: string | number;
  trigger: string;
  content: string | React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  className?: string;
}

export function Accordion({ items, allowMultiple = false, className }: AccordionProps) {
  const [openIds, setOpenIds] = useState<(string | number)[]>([]);

  const handleToggle = (id: string | number) => {
    if (allowMultiple) {
      setOpenIds(prev =>
        prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
      );
    } else {
      setOpenIds(prev => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={twMerge("space-y-3", className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        
        return (
          <div
            key={item.id}
            className="border border-slate-100 rounded-2xl bg-white overflow-hidden shadow-sm hover:border-slate-200 transition-colors"
          >
            <button
              onClick={() => handleToggle(item.id)}
              className="flex w-full items-center justify-between p-5 text-left font-semibold text-[#0F172A] hover:bg-[#F8FAFC] transition-colors gap-4 cursor-pointer focus:outline-none"
              aria-expanded={isOpen}
            >
              <span className="text-sm md:text-base">{item.trigger}</span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="text-[#0077B6] shrink-0"
              >
                <ChevronDown className="h-5 w-5" />
              </motion.div>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <div className="p-5 pt-0 border-t border-slate-50 text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
