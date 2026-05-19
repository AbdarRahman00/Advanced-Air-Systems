import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface DivProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className, ...props }: DivProps) {
  return (
    <div
      className={twMerge(
        "rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300",
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: DivProps) {
  return (
    <div
      className={twMerge("flex flex-col space-y-1.5 p-6", className)}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={twMerge(
        "text-lg font-bold leading-none tracking-tight text-[#0F172A]",
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={twMerge("text-sm text-slate-500 leading-relaxed", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }: DivProps) {
  return <div className={twMerge("p-6 pt-0", className)} {...props} />;
}

export function CardFooter({ className, ...props }: DivProps) {
  return (
    <div
      className={twMerge("flex items-center p-6 pt-0 border-t border-slate-50 mt-4", className)}
      {...props}
    />
  );
}
