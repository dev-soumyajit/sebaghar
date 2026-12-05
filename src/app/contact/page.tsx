import type { Metadata } from "next";
import { Eyebrow, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { fullAddress, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Sebaghar 24×7 Health Care Services | Mukundapur, Kolkata 700099",
  description: `Call or WhatsApp Sebaghar any time for home nursing, attendants and ICU setup. Office: ${fullAddress}, near RTIICS & Manipal Hospitals Mukundapur.`,
  alternates: { canonical: "/contact" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  const cards = [
    { icon: PhoneIcon, label: "Call", value: site.phoneDisplay, href: site.phoneHref },
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Message us", href: whatsappLink(), external: true },
    { icon: ClockIcon, label: "Hours", value: "24 hours · 7 days" },
  ];
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="Contact"
        title={<>Talk to us — <em className="text-pine">any hour.</em></>}
        lead="The fastest way is a call or a WhatsApp message. Share the prescription or discharge summary if you have it, and we'll tell you what we can arrange and by when."
      />

      <section className="pb-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-3 sm:px-8">
          {cards.map(({ icon: Icon, label, value, href, external }, i) => {
            const inner = (
              <>
                <Icon className="h-6 w-6 text-clay" />
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-muted">{label}</p>
                <p className="mt-1 font-display text-2xl">{value}</p>
              </>
            );
            return (
              <Reveal key={label} delay={i * 0.06}>
                {href ? (
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="block h-full rounded-3xl border border-ink/10 bg-paper p-7 transition hover:border-pine/40"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="h-full rounded-3xl border border-ink/10 bg-paper p-7">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal className="rounded-[28px] border border-ink/10 bg-sand/50 p-7 sm:p-10">
            <Eyebrow>Send an enquiry</Eyebrow>
            <div className="mt-8">
              <EnquiryForm />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col overflow-hidden rounded-[28px] border border-ink/10 bg-paper">
            <iframe
              title={`${site.name} on Google Maps`}
              src={site.mapEmbedUrl}
              className="min-h-[320px] w-full flex-1"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex gap-3 p-7">
              <PinIcon className="mt-1 h-5 w-5 shrink-0 text-clay" />
              <div>
                <p className="font-medium">{fullAddress}</p>
                <p className="mt-1 text-sm text-muted">{site.address.landmark}</p>
                <a href={site.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-block text-sm font-medium text-pine">
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
