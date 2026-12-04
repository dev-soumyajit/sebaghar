import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CtaBand } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon, ServiceIcon } from "@/components/Icons";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Home Care Services in Mukundapur, Kolkata | Nursing, Attendant, ICU at Home",
  description:
    "All Sebaghar home care services in Mukundapur and south-east Kolkata — 24×7 emergency nurse visits, wound dressing, IV cannulation, Ryle's tube placement, colostomy care, home nursing, patient attendant, elderly care, ICU setup, physiotherapy, equipment on rent, lab tests and newborn care.",
  alternates: { canonical: "/services" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="Services"
        title={<>Home care services, <em className="text-pine">day and night.</em></>}
        lead="Every service below is available across Mukundapur, Ajoy Nagar, Kalikapur, Santoshpur, Nayabad and nearby — as a single visit, a 12-hour shift or 24-hour live-in care."
      />
      <section className="pb-12">
        <div className="mx-auto max-w-7xl space-y-5 px-5 sm:px-8">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={0.04}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid items-center gap-6 rounded-[28px] border border-ink/10 bg-paper p-7 transition hover:border-pine/40 hover:shadow-[0_24px_50px_-30px_rgba(19,48,43,0.45)] sm:p-9 md:grid-cols-[auto_1.2fr_2fr_auto]"
              >
                <span className="font-display text-lg text-muted">{String(i + 1).padStart(2, "0")}</span>
                <div className="flex items-center gap-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-mint-soft text-pine transition group-hover:bg-pine group-hover:text-paper">
                    <ServiceIcon name={s.icon} className="h-8 w-8" />
                  </span>
                  <h2 className="font-display text-2xl leading-tight sm:text-[1.7rem]">{s.name}</h2>
                </div>
                <p className="leading-relaxed text-muted">{s.short}</p>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 transition group-hover:border-clay group-hover:bg-clay group-hover:text-paper">
                  <ArrowIcon className="h-5 w-5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
