import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import * as Icons from "lucide-react";
import { servicesData, ServiceDetail } from "@/data/services";
import { testimonialsData } from "@/data/testimonials";
import { siteConfig } from "@/config/site";
import { getFAQPageSchema, getBreadcrumbSchema } from "@/lib/seo";
import { Accordion } from "@/components/ui/Accordion";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate static routes at build time for all 11 services
export async function generateStaticParams() {
  return servicesData.map((s) => ({
    slug: s.slug,
  }));
}

// Helper to render lucide icons dynamically based on name
function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Settings className={className} />;
  return <IconComponent className={className} />;
}

// Generate metadata dynamically for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.headline,
    description: service.seoDescription,
    alternates: {
      canonical: `${siteConfig.url}/services/${slug}`,
    },
    openGraph: {
      title: `${service.title} | ${siteConfig.name}`,
      description: service.seoDescription,
      url: `${siteConfig.url}/services/${slug}`,
      type: "article",
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) notFound();

  // Find related service data
  const relatedServices = servicesData.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  // Find a matching testimonial for a review snippet on the page
  const matchingTestimonial =
    testimonialsData.find((t) => t.service.toLowerCase().includes(service.title.toLowerCase())) ||
    testimonialsData[0];

  // Map FAQ to Accordion items
  const accordionItems = service.faqs.map((f, i) => ({
    id: `faq-${i}`,
    trigger: f.q,
    content: f.a,
  }));

  // Schema markups
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.title, url: `/services/${slug}` },
  ]);

  const faqSchema = getFAQPageSchema(service.faqs);

  return (
    <>
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="flex flex-col w-full bg-white">
        
        {/* 1. SEO Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50/50 py-16 md:py-20 border-b border-slate-100 text-left">
          {/* Decorative sphere */}
          <div className="absolute top-0 right-0 h-[300px] w-[300px] rounded-full bg-[#0077B6]/5 blur-3xl -z-10 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 flex flex-col gap-5">
                <Link href="/" className="inline-flex items-center gap-1 text-xs font-bold text-[#0077B6] hover:underline uppercase tracking-wider">
                  <Icons.ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Home</span>
                </Link>
                
                <div className="inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B3C5D]/5 border border-[#0B3C5D]/10">
                  <ServiceIcon name={service.iconName} className="h-4.5 w-4.5 text-[#0B3C5D]" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#0B3C5D]">
                    HVAC Specialization
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0B3C5D] tracking-tight uppercase leading-[1.1]">
                  {service.headline}
                </h1>

                <p className="text-slate-600 text-base md:text-lg font-semibold leading-relaxed max-w-2xl">
                  {service.shortDesc}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mt-2">
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#FF6B35] hover:bg-[#E0531E] text-white font-extrabold rounded-full text-sm shadow-md transition-all active:scale-98 cursor-pointer"
                  >
                    <Icons.Phone className="h-4.5 w-4.5" />
                    <span>Call Now: {siteConfig.phone}</span>
                  </a>
                  <Button href="/contact" variant="outline" size="lg">
                    <Icons.Calendar className="h-4.5 w-4.5" />
                    <span>Schedule Appointment</span>
                  </Button>
                </div>
              </div>

              {/* Trust Panel Widget */}
              <div className="lg:col-span-4 w-full">
                <div className="bg-[#0B3C5D] text-white rounded-3xl p-6 md:p-8 border border-slate-700/60 shadow-lg flex flex-col gap-5">
                  <span className="text-[10px] font-black uppercase text-[#FF6B35] tracking-widest leading-none">
                    Guaranteed Performance
                  </span>
                  <h3 className="text-lg font-extrabold tracking-tight uppercase">
                    Sebring's Trusted HVAC Experts
                  </h3>
                  <div className="h-[1px] bg-slate-700" />
                  <ul className="flex flex-col gap-3 text-xs md:text-sm font-semibold">
                    <li className="flex items-center gap-2.5">
                      <Icons.CheckCircle2 className="h-4.5 w-4.5 text-[#FF6B35] shrink-0" />
                      <span>24/7 Emergency Dispatch</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Icons.CheckCircle2 className="h-4.5 w-4.5 text-[#FF6B35] shrink-0" />
                      <span>Licensed & Insured ({siteConfig.license})</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Icons.CheckCircle2 className="h-4.5 w-4.5 text-[#FF6B35] shrink-0" />
                      <span>NATE-Certified Teams</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Icons.CheckCircle2 className="h-4.5 w-4.5 text-[#FF6B35] shrink-0" />
                      <span>100% Satisfaction Guarantee</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 2. Intro Content & Benefits Grid */}
        <section className="bg-white py-16 md:py-24 border-b border-slate-100 text-left w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Detailed copy description */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <h2 className="text-2xl md:text-3xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
                  About Our {service.title} Service
                </h2>
                <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
                  {service.description}
                </p>
                <div className="bg-[#F8FAFC] border-l-4 border-[#0077B6] p-6 rounded-r-2xl my-2">
                  <p className="text-slate-650 text-sm italic font-medium leading-relaxed">
                    "{matchingTestimonial.comment}"
                  </p>
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase mt-3 tracking-wider">
                    <span>— {matchingTestimonial.name}, {matchingTestimonial.location}</span>
                    <span className="text-[#0077B6]">Verified Client</span>
                  </div>
                </div>
                <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
                  {service.localCopy}
                </p>
              </div>

              {/* Service Benefits Grid */}
              <div className="lg:col-span-5 w-full">
                <Card className="border border-slate-150 shadow-sm rounded-3xl bg-[#F8FAFC]">
                  <CardContent className="p-6 md:p-8 flex flex-col gap-5">
                    <h3 className="text-lg font-extrabold text-[#0B3C5D] tracking-tight uppercase border-b border-slate-200 pb-3">
                      Key Service Benefits
                    </h3>
                    <ul className="flex flex-col gap-4 text-xs md:text-sm font-semibold text-slate-700">
                      {service.benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Icons.Check className="h-5 w-5 text-[#0077B6] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

            </div>
          </div>
        </section>

        {/* 3. Why Choose Us (Specific Core Value details) */}
        <section className="bg-[#F8FAFC] py-16 border-b border-slate-100 text-left w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center gap-3 mb-12">
              <Badge variant="accent" className="px-3 py-1">
                Local Choice
              </Badge>
              <h2 className="text-2xl md:text-3xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
                Why Choose Us for {service.title}?
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-4">
              {service.whyChooseUs.map((w, idx) => (
                <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex flex-col gap-3">
                  <div className="h-10 w-10 bg-[#0077B6]/5 text-[#0077B6] rounded-xl flex items-center justify-center shrink-0 border border-[#0077B6]/5">
                    <Icons.Check className="h-5 w-5" />
                  </div>
                  <h4 className="text-base font-extrabold text-[#0B3C5D] tracking-tight">
                    {w.title}
                  </h4>
                  <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed mt-1">
                    {w.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. HVAC Process Section */}
        <section className="bg-white py-16 md:py-24 border-b border-slate-100 text-left w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center gap-3 mb-16">
              <Badge variant="secondary" className="px-3 py-1">
                Workflow
              </Badge>
              <h2 className="text-2xl md:text-3xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
                Our {service.title} Service Process
              </h2>
              <p className="text-slate-500 text-sm md:text-base font-medium max-w-md">
                We believe in complete transparency and clean execution. Here is what to expect during our service visit.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative mt-4">
              {service.process.map((step, idx) => (
                <div key={idx} className="flex flex-col gap-4 text-left relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-[#0B3C5D] text-white flex items-center justify-center font-black text-sm shrink-0 shadow-md">
                      {idx + 1}
                    </div>
                    {idx < 4 && (
                      <div className="hidden md:block h-[2px] bg-slate-100 flex-grow" />
                    )}
                  </div>
                  <div className="flex flex-col mt-2">
                    <h4 className="text-sm font-extrabold text-[#0B3C5D]">
                      Step {idx + 1}
                    </h4>
                    <p className="text-slate-500 text-xs font-semibold leading-relaxed mt-1">
                      {step}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. FAQ Accordion Section */}
        <section className="bg-[#F8FAFC] py-16 md:py-20 border-b border-slate-100 text-left w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              <div className="lg:col-span-4 flex flex-col gap-5 text-left">
                <Badge variant="default" className="px-3 py-1 self-start">
                  Faqs
                </Badge>
                <h2 className="text-2xl md:text-3xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
                  {service.title} FAQs
                </h2>
                <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
                  Find fast answers to common questions regarding our {service.title} diagnostic processes, pricing, and warranties.
                </p>
              </div>

              <div className="lg:col-span-8 w-full">
                <Accordion items={accordionItems} />
              </div>

            </div>
          </div>
        </section>

        {/* 6. Related Services Section */}
        <section className="bg-white py-16 border-b border-slate-100 text-left w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center gap-3 mb-12">
              <Badge variant="secondary" className="px-3 py-1">
                Explore More
              </Badge>
              <h2 className="text-2xl md:text-3xl font-black text-[#0B3C5D] tracking-tight uppercase leading-tight">
                Related Heating & Cooling Services
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-4">
              {relatedServices.map((rs: ServiceDetail) => (
                <Link key={rs.slug} href={`/services/${rs.slug}`} className="block group cursor-pointer focus:outline-none">
                  <Card className="border border-slate-150 shadow-sm hover:border-[#0077B6] duration-300 flex flex-col justify-between h-full rounded-2xl bg-white">
                    <CardContent className="p-6 flex flex-col gap-4 text-left">
                      <div className="h-10 w-10 rounded-xl bg-[#0B3C5D]/10 text-[#0B3C5D] group-hover:bg-[#0077B6] group-hover:text-white flex items-center justify-center shrink-0 border border-[#0B3C5D]/5 transition-colors">
                        <ServiceIcon name={rs.iconName} className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <h4 className="text-base font-black text-[#0B3C5D] uppercase group-hover:text-[#0077B6] transition-colors leading-tight">
                          {rs.title}
                        </h4>
                        <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                          {rs.shortDesc}
                        </p>
                      </div>
                    </CardContent>
                    <div className="px-6 pb-6 pt-0 flex items-center justify-between text-xs font-bold text-[#0B3C5D] group-hover:text-[#FF6B35] transition-colors">
                      <span>EXPLORE SERVICE</span>
                      <Icons.ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Final Conversion Callout banner */}
        <section className="bg-white py-16 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-[#0B3C5D] to-[#0077B6] rounded-3xl p-8 md:p-12 text-white text-center shadow-xl border border-slate-700 relative overflow-hidden">
              <div className="flex flex-col items-center gap-6">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight max-w-2xl leading-tight">
                  Need Professional {service.title} in Sebring FL?
                </h2>
                <p className="text-slate-200 text-xs md:text-sm font-semibold max-w-md leading-relaxed">
                  Don't let HVAC breakdowns compromise your family's comfort. Our emergency dispatcher is standing by. Get flat-rate quotes today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full mt-2">
                  <a
                    href={`tel:${siteConfig.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-[#0B3C5D] font-extrabold rounded-full hover:bg-slate-100 transition-colors shadow-md text-sm cursor-pointer w-full sm:w-auto shrink-0"
                  >
                    <Icons.Phone className="h-4 w-4 fill-current" />
                    <span>Call Now: {siteConfig.phone}</span>
                  </a>
                  <Button href="/contact" variant="accent" size="lg" className="w-full sm:w-auto">
                    <Icons.Calendar className="h-4.5 w-4.5" />
                    <span>Book Service Online</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
