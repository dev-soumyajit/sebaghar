import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { JsonLd, businessSchema } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { siteKeywords, verification } from "@/lib/seo";

const display = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
});

const body = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const bangla = Noto_Serif_Bengali({
  variable: "--font-noto-bn",
  subsets: ["bengali"],
  weight: ["500"],
  preload: false,
});

const title = "24×7 Health Care Services in Mukundapur, Kolkata | Home Nurse & Attendant";
const description =
  "Sebaghar (24×7 Health Care Services) provides round-the-clock home nursing, emergency nurse visits, patient attendants (ayah), elderly care, ICU setup at home, physiotherapy and medical equipment on rent in Mukundapur, Ajoy Nagar, Kalikapur & south-east Kolkata. Call or WhatsApp any time.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s` },
  description,
  applicationName: site.name,
  keywords: [
    ...siteKeywords,
    "elderly care Kolkata",
    "ICU setup at home Kolkata",
    "physiotherapy at home Kolkata",
    "oxygen concentrator on rent Kolkata",
    "hospital bed on rent Kolkata",
    "blood test at home Kolkata",
  ],
  verification: {
    google: verification.google,
    other: verification.bing ? { "msvalidate.01": verification.bing } : undefined,
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.legalName,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: true },
  category: "health",
  other: {
    "geo.region": "IN-WB",
    "geo.placename": "Mukundapur, Kolkata",
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#0e5a4e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${bangla.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <JsonLd data={businessSchema()} />
      </body>
    </html>
  );
}
