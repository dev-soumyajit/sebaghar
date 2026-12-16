/**
 * One place for every business detail used across the site, the SEO tags and the
 * structured data. Change it here and it changes everywhere.
 */

/** bump when page content changes; used as <lastmod> in the sitemap */
export const SITE_UPDATED = "2026-12-16";

export const site = {
  name: "Sebaghar",
  nameBangla: "সেবাঘর",
  legalName: "Sebaghar 24×7 Health Care Services",
  /** the name the business currently uses on Google Maps, kept for NAP matching */
  alternateName: "24×7 Health Care Services",
  // how the business is written on Google Maps and on its banner, so searches
  // for any spelling ("24*7 health care", "24x7 health care services") match
  otherNames: [
    "24×7 Health care services",
    "24x7 Health Care Services",
    "24*7 Health Care Services",
    "24/7 Health Care Services",
    "24*7 হেলথ কেয়ার সার্ভিসেস",
  ],
  tagline: "Home health care in Mukundapur, Kolkata — day and night",
  url: "https://sebaghar.in",

  phoneDisplay: "+91 86175 21722",
  phoneHref: "tel:+918617521722",
  whatsappNumber: "918617521722", // digits only, with country code
  email: "care@sebaghar.in",

  address: {
    building: "Prahallad Bhavan",
    street: "Dinesh Nagar, Mukundapur",
    landmark: "Near RTIICS & Manipal Hospitals (AMRI) Mukundapur",
    locality: "Mukundapur",
    city: "Kolkata",
    region: "West Bengal",
    regionCode: "WB",
    postalCode: "700099",
    country: "IN",
  },

  // from the Google Maps listing's plus code FCQ4+V2 Kolkata (7MJCFCQ4+V2)
  geo: { lat: 22.48969, lng: 88.40506 },

  googleMapsUrl: "https://www.google.com/maps?cid=11973134871727279545",
  googleReviewUrl: "https://www.google.com/maps?cid=11973134871727279545",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=24%C3%977%20Health%20care%20services%2C%20Dinesh%20Nagar%2C%20Mukundapur%2C%20Kolkata%20700099&z=15&output=embed",

  languages: ["Bengali", "Hindi", "English"],

  social: {
    facebook: "",
    instagram: "",
  },
} as const;

export const fullAddress = `${site.address.building}, ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export function whatsappLink(message?: string) {
  const text = message ?? "Hello Sebaghar, I need home care support. Please call me back.";
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/areas", label: "Areas" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
