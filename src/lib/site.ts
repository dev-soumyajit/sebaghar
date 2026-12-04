/**
 * One place for every business detail used across the site, the SEO tags and the
 * structured data. Change it here and it changes everywhere.
 *
 * TODO before launch (marked "CONFIRM" below):
 *  - phone / whatsapp number of the client
 *  - exact map coordinates (open the Google Maps pin, right-click > copy lat,lng)
 */

export const site = {
  name: "Sebaghar",
  nameBangla: "সেবাঘর",
  legalName: "Sebaghar 24×7 Home Health Care",
  /** the name the business currently uses on Google Maps, kept for NAP matching */
  alternateName: "24×7 Health Care Services",
  tagline: "Home health care in Mukundapur, Kolkata — day and night",
  url: "https://sebaghar.in",

  // CONFIRM: replace with the client's real numbers (digits only for whatsapp)
  phoneDisplay: "+91 98300 00000",
  phoneHref: "tel:+919830000000",
  whatsappNumber: "919830000000",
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

  // CONFIRM: approximate pin for Dinesh Nagar, Mukundapur
  geo: { lat: 22.4936, lng: 88.4006 },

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
