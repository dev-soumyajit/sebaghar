import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; "<" is escaped to avoid closing the tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const businessId = `${site.url}/#business`;

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "LocalBusiness"],
    "@id": businessId,
    name: site.legalName,
    alternateName: [site.name, site.alternateName, ...site.otherNames, site.nameBangla],
    description:
      "24×7 home health care in Mukundapur, Kolkata: emergency nurse visits, wound dressing, IV cannulation, Ryle's tube placement, colostomy care, home nursing, patient attendants, elderly care, ICU setup at home, physiotherapy, medical equipment on rent and lab tests at home.",
    url: site.url,
    logo: `${site.url}/logo.svg`,
    image: `${site.url}/opengraph-image`,
    telephone: site.phoneHref.replace("tel:", ""),
    email: site.email,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Bank transfer",
    knowsLanguage: site.languages,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.building}, ${site.address.street}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.googleMapsUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
        geoRadius: 12000,
      },
      ...areas.map((a) => ({ "@type": "Place", name: `${a.name}, Kolkata` })),
      { "@type": "City", name: "Kolkata" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Home health care services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          url: `${site.url}/services/${s.slug}`,
          description: s.short,
        },
      })),
    },
    sameAs: [site.googleMapsUrl, site.social.facebook, site.social.instagram].filter(Boolean),
    slogan: site.tagline,
  };
}

/**
 * Tells Google the site's name for the search result header ("Sebaghar" instead
 * of "sebaghar.in"). Google reads it from the home page.
 */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: [site.legalName, site.alternateName, "sebaghar.in"],
    url: `${site.url}/`,
    inLanguage: "en-IN",
    publisher: { "@id": businessId },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
