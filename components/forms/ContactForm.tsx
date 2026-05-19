"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { servicesData } from "@/data/services";

export function ContactForm() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    zip: "",
    urgency: "Normal",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Pre-fill form from query params if coming from hero estimate
  useEffect(() => {
    const serviceParam = searchParams.get("service");
    const zipParam = searchParams.get("zip");
    const urgencyParam = searchParams.get("urgency");

    if (serviceParam || zipParam || urgencyParam) {
      setFormData(prev => ({
        ...prev,
        service: serviceParam || "",
        zip: zipParam || "",
        urgency: urgencyParam || "Normal"
      }));
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.service) return;

    setLoading(true);
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_15px_40px_rgba(15,23,42,0.06)] text-center flex flex-col items-center justify-center gap-5 min-h-[450px]"
      >
        <div className="h-14 w-14 rounded-full bg-[#0077B6]/10 flex items-center justify-center text-[#0077B6] animate-bounce">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-extrabold text-[#0B3C5D] uppercase tracking-tight">
            Thank You, {formData.name}!
          </h3>
          <p className="text-slate-500 text-sm font-semibold max-w-sm leading-relaxed mx-auto">
            Your HVAC request has been successfully dispatched to our Sebring scheduling desk.
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-100 text-slate-500 text-xs font-semibold max-w-xs leading-relaxed">
          {formData.urgency === "Emergency" || formData.urgency === "Urgent" ? (
            <span className="text-red-500 font-extrabold flex items-center gap-1.5 justify-center">
              <AlertTriangle className="h-4.5 w-4.5 animate-pulse" />
              PRIORITY EMERGENCY DISPATCH ACTIVE.
            </span>
          ) : (
            <span>A representative will reach out at {formData.phone} shortly.</span>
          )}
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="text-xs font-extrabold text-[#0077B6] hover:text-[#0B3C5D] transition-colors underline cursor-pointer"
        >
          Submit Another Request
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-[0_15px_40px_rgba(15,23,42,0.05)] w-full">
      <div className="flex flex-col gap-1 mb-6 border-b border-slate-150 pb-4 text-left">
        <span className="text-xs font-extrabold uppercase text-[#FF6B35] tracking-wider">
          Instant Scheduling Path
        </span>
        <h3 className="text-xl font-extrabold text-[#0B3C5D] tracking-tight">
          Request Service or Estimate
        </h3>
        <p className="text-slate-400 text-xs font-medium mt-0.5">
          Fill out our form below to secure same-day dispatch from our Sebring, FL office.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
        {/* Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-name" className="text-xs font-bold text-slate-700">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="e.g. John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#0077B6] focus:ring-1 focus:ring-[#0077B6]"
          />
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Phone */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-phone" className="text-xs font-bold text-slate-700">
              Phone Number *
            </label>
            <input
              id="contact-phone"
              type="tel"
              required
              placeholder="e.g. (863) 385-2665"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#0077B6] focus:ring-1 focus:ring-[#0077B6]"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-email" className="text-xs font-bold text-slate-700">
              Email Address *
            </label>
            <input
              id="contact-email"
              type="email"
              required
              placeholder="e.g. name@domain.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#0077B6] focus:ring-1 focus:ring-[#0077B6]"
            />
          </div>
        </div>

        {/* Service and Zip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Service Dropdown */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-service" className="text-xs font-bold text-slate-700">
              Required HVAC Service *
            </label>
            <select
              id="contact-service"
              required
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700 bg-white focus:outline-none focus:border-[#0077B6] focus:ring-1 focus:ring-[#0077B6]"
            >
              <option value="">-- Choose Option --</option>
              {servicesData.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          {/* Zip Code */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-zip" className="text-xs font-bold text-slate-700">
              Service Zip Code
            </label>
            <input
              id="contact-zip"
              type="text"
              placeholder="e.g. 33870"
              pattern="^[0-9]{5}$"
              maxLength={5}
              value={formData.zip}
              onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
              className="w-full rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#0077B6] focus:ring-1 focus:ring-[#0077B6]"
            />
          </div>
        </div>

        {/* Urgency selectors */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-700">
            Request Urgency
          </label>
          <div className="grid grid-cols-3 gap-2">
            {["Normal", "Urgent", "Emergency"].map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setFormData({ ...formData, urgency: level })}
                className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  formData.urgency === level
                    ? level === "Emergency"
                      ? "bg-red-500 border-red-500 text-white shadow-sm font-extrabold"
                      : "bg-[#0077B6] border-[#0077B6] text-white shadow-sm font-extrabold"
                    : "bg-transparent border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-message" className="text-xs font-bold text-slate-700">
            Describe Your HVAC Request
          </label>
          <textarea
            id="contact-message"
            rows={4}
            placeholder="Tell us what cooling or heating issues you are experiencing..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full rounded-xl border border-slate-200 p-3 text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#0077B6] focus:ring-1 focus:ring-[#0077B6]"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-[#FF6B35] hover:bg-[#E0531E] text-white font-extrabold py-3.5 rounded-xl shadow-md transition-all hover:shadow-lg active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-sm"
        >
          {loading ? (
            <>
              <Loader2 className="h-4.5 w-4.5 animate-spin" />
              <span>Sending Dispatch Request...</span>
            </>
          ) : (
            <>
              <Send className="h-4.5 w-4.5" />
              <span>Submit Schedule Request</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
