"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

type ButtonVariant = "primary" | "secondary" | "accent" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: React.ReactNode;
  className?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer shadow-sm";
  
  const variants = {
    primary: "bg-[#0B3C5D] text-white hover:bg-[#082E47] focus:ring-[#0B3C5D]",
    secondary: "bg-[#0077B6] text-white hover:bg-[#005B8C] focus:ring-[#0077B6]",
    accent: "bg-[#FF6B35] text-white hover:bg-[#E0531E] focus:ring-[#FF6B35] shadow-md hover:shadow-lg transition-all",
    outline: "border-2 border-[#0B3C5D] text-[#0B3C5D] bg-transparent hover:bg-[#F0F5FA] focus:ring-[#0B3C5D]",
    ghost: "text-[#0F172A] bg-transparent hover:bg-slate-100 focus:ring-slate-300 shadow-none"
  };

  const sizes = {
    sm: "px-4 py-1.5 text-xs",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base"
  };

  const combinedClasses = twMerge(clsx(baseStyles, variants[variant], sizes[size], className));

  const content = (
    <motion.span
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="inline-flex items-center justify-center gap-2 w-full"
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {content}
    </button>
  );
}
