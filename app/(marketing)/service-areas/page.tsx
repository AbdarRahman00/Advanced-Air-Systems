import React from "react";
import { Metadata } from "next";
import { MapPin, Phone, Calendar, ShieldCheck, Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "HVAC Service Areas | Sebring, Avon Park, Lake Placid FL",
  description: `Advanced Air Systems provides same-day diagnostic repair and HVAC installations across Highlands County, including Sebring, Avon Park, and Lake Placid, FL.`,
};

export default function ServiceAreasPage() {
  const cities = [
    {
      name: "Sebring",
      zip: "33870, 33872, 33875, 33876",
      desc: "As our primary headquarters, Sebring is our most active service zone. We keep home comfort systems in check near Highlands Hammock State Park, down US Highway 27, and surrounding Lake Jackson. Whether you need a 2:00 AM emergency AC repair or a high-efficiency replacement system, our local technicians are dispatched within minutes.",
      features: ["Same-Day AC Diagnostics", "24/7 Emergency Dispatch", "Rooftop Commercial HVAC Care", "Duct Sealing & Air Quality"]
    },
    {
      name: "Avon Park",
      zip: "33825, 33826",
      desc: "Avon Park homes and commercial operations rely heavily on stable air conditioning during intense Florida heat waves. Our certified trucks regularly patrol Avon Park, delivering rapid-response heat pump repair, smart thermostat installation, and full system tune-ups to extend equipment lifespans while lowering monthly power bills.",
      features: ["Premium Heat Pump Replacements", "Bi-Annual Tune-Up Tuneups", "Indoor Purification (REME HALO)", "Upfront Flat-Rate Quotes"]
    },
    {
      name: "Lake Placid",
      zip: "33852, 33862",
      desc: "Our Lake Placid comfort solutions prioritize maximum energy efficiency and exceptional indoor air quality. We install germicidal UV-C lights to combat mold growth in air handlers, repair leaky attic duct joints, and specialize in quiet, durable high-SEER2 system upgrades to combat local humidity levels.",
      features: ["High-SEER2 Cooling Installs", "Air Duct Repair & Mastic Sealing", "Coil Sanitizing UV Lights", "Friendly local technicians"]
    },
    {
      name: "Highlands County",
      zip: "All Surrounding Local Areas",
      desc: "We serve the heart of Highlands County. From rural agricultural properties to dense residential communities, our logistics system ensures a NATE-certified Advanced Air technician reaches your home promptly with a fully-stocked truck prepared to solve problems in one visit.",
      features: ["County-Wide Dispatch System", "100% Satisfaction Guarantee", "Licensed FL License CAC1818296", "Friendly, background-checked crews"]
    }
  ];

  return (
    <div className="flex flex-col w-full bg-white text-left">
      
      {/* 1. Page Header Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/50 py-16 border-b border-slate-100">
        <div className="absolute top-0 right-0 h-[300px] w-[300px] rounded-full bg-[#0077B6]/5 blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl flex flex-col gap-4">
            <Badge variant="secondary" className="px-3 py-1 self-start">
              Our Coverage
            </Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
              Our Florida Service Areas
            </h1>
            <p className="text-slate-600 text-base md:text-lg font-semibold leading-relaxed">
              We deliver same-day residential and commercial HVAC diagnostics, emergency repairs, and high-efficiency system replacements across Highlands County, FL.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Detailed Cities Directories */}
      <section className="py-16 md:py-24 border-b border-slate-100 w-full bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-16">
            {cities.map((city, idx) => (
              <div
                key={city.name}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start ${
                  idx > 0 ? "border-t border-slate-100 pt-16" : ""
                }`}
              >
                {/* City Brief */}
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="h-9 w-9 rounded-xl bg-[#0077B6]/10 text-[#0077B6] flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-[#0B3C5D] tracking-tight uppercase leading-none">
                      {city.name}, FL
                    </h2>
                  </div>
                  <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                    Zip Codes served: <span className="text-slate-600 font-semibold">{city.zip}</span>
                  </div>
                  <p className="text-slate-500 text-sm md:text-base leading-relaxed mt-2 font-medium">
                    {city.desc}
                  </p>
                  
                  {/* Call Area */}
                  <div className="flex items-center gap-3.5 mt-4">
                    <a
                      href={`tel:${siteConfig.phoneRaw}`}
                      className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FF6B35] hover:text-[#E0531E] transition-colors"
                    >
                      <Phone className="h-4.5 w-4.5 fill-current animate-bounce" />
                      <span>Call {city.name} Dispatch: {siteConfig.phone}</span>
                    </a>
                  </div>
                </div>

                {/* City Service Features Grid */}
                <div className="lg:col-span-5 w-full">
                  <Card className="border border-slate-100 shadow-sm bg-[#F8FAFC] rounded-2xl">
                    <CardContent className="p-6 md:p-8 flex flex-col gap-4">
                      <h4 className="text-sm font-extrabold text-[#0B3C5D] uppercase tracking-tight border-b border-slate-200 pb-2.5">
                        HVAC Offerings in {city.name}
                      </h4>
                      <ul className="flex flex-col gap-3 text-xs md:text-sm font-semibold text-slate-700">
                        {city.features.map((feat, i) => (
                          <li key={i} className="flex items-center gap-2.5">
                            <div className="h-5 w-5 rounded-full bg-[#0077B6]/15 text-[#0077B6] flex items-center justify-center shrink-0">
                              <Check className="h-3 w-3" />
                            </div>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Final Conversion Box */}
      <section className="py-16 md:py-20 w-full bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-[#0B3C5D] uppercase tracking-tight">
              Rapid Same-Day Response Guaranteed
            </h2>
            <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
              Our technicians live in Highlands County, assuring the speediest diagnostic service. Call our 24/7 dispatcher or secure your appt online today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full mt-2">
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#FF6B35] hover:bg-[#E0531E] text-white font-extrabold rounded-full text-sm shadow-md transition-all active:scale-98 cursor-pointer w-full sm:w-auto"
              >
                <Phone className="h-4.5 w-4.5" />
                <span>Call Now: {siteConfig.phone}</span>
              </a>
              <Button href="/contact" variant="outline" size="lg" className="w-full sm:w-auto">
                <Calendar className="h-4.5 w-4.5" />
                <span>Book Service Online</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
