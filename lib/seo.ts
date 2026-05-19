import { siteConfig } from "@/config/site";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "name": siteConfig.name,
    "image": `${siteConfig.url}/logo-share.jpg`, // standard social sharing image fallback
    "@id": `${siteConfig.url}/#business`,
    "url": siteConfig.url,
    "telephone": siteConfig.phoneRaw,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "316 Maple Ave",
      "addressLocality": "Sebring",
      "addressRegion": "FL",
      "postalCode": "33870",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 27.4965319,
      "longitude": -81.4429786
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "12:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday"],
        "opens": "00:00",
        "closes": "23:59",
        "description": "24/7 Emergency Service Dispatch"
      }
    ],
    "sameAs": [
      siteConfig.socials.facebook,
      siteConfig.socials.linkedin,
      siteConfig.socials.maps
    ],
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Sebring, FL" },
      { "@type": "AdministrativeArea", "name": "Avon Park, FL" },
      { "@type": "AdministrativeArea", "name": "Lake Placid, FL" },
      { "@type": "AdministrativeArea", "name": "Highlands County, FL" }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": siteConfig.googleRating.toString(),
      "reviewCount": siteConfig.reviewsCount.toString(),
      "bestRating": "5",
      "worstRating": "1"
    }
  };
}

export function getFAQPageSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${siteConfig.url}${item.url}`
    }))
  };
}
