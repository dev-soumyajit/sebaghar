import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonCall, ButtonWhatsApp, CtaBand, Eyebrow, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon, PinIcon, ServiceIcon } from "@/components/Icons";
import { JsonLd, breadcrumbSchema, businessId } from "@/components/JsonLd";
import { areas, getArea } from "@/lib/areas";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) return {};
  const title = `24×7 Home Nursing & Patient Care in ${a.name}, Kolkata | Sebaghar`;
  const description = `Nurse at home, aya / patient attendant, elderly care, ICU setup, physiotherapy and oxygen concentrator on rent in ${a.name}, Kolkata. Sebaghar is based in Mukundapur — call or WhatsApp any time, day or night.`;
  return {
    title,
    description,
    keywords: [
      `home nursing ${a.name} Kolkata`,
      `nurse at home ${a.name}`,
      `aya centre ${a.name}`,
      `patient attendant ${a.name}`,
      `elderly care ${a.name} Kolkata`,
      `physiotherapy at home ${a.name}`,
      `oxygen concentrator on rent ${a.name}`,
    ],
    alternates: { canonical: `/areas/${a.slug}` },
    openGraph: { title, description, url: `/areas/${a.slug}` },
  };
}

export default async function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Areas", path: "/areas" },
    { name: a.name, path: `/areas/${a.slug}` },
  ];

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={`Home care in ${a.name}`}
        title={<>Nurses &amp; caregivers in <em className="text-pine">{a.name}</em>, round the clock.</>}
        lead={a.blurb}
      >
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonWhatsApp text={`Hello Sebaghar, I need home care in ${a.name}. Details:`} />
          <ButtonCall />
        </div>
      </PageHero>

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal className="rounded-[28px] border border-ink/10 bg-paper p-8">
            <Eyebrow>Neighbourhoods we reach</Eyebrow>
            <ul className="mt-6 flex flex-wrap gap-2">
              {a.nearby.map((n) => (
                <li key={n} className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-4 py-2 text-sm">
                  <PinIcon className="h-3.5 w-3.5 text-pine" /> {n}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="rounded-[28px] bg-ink p-8 text-paper">
            <Eyebrow light>Hospitals nearby</Eyebrow>
            <ul className="mt-6 space-y-3">
              {a.hospitals.map((h) => (
                <li key={h} className="border-b border-paper/10 pb-3 text-paper/85">{h}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-paper/45">
              Listed for reference. We help families with care at home after treatment at any hospital.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-3xl sm:text-4xl">Services available in {a.name}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group flex flex-col rounded-3xl border border-ink/10 bg-cream p-6 transition hover:border-pine/40">
                <ServiceIcon name={s.icon} className="h-8 w-8 text-pine" />
                <p className="mt-5 font-display text-xl">{s.name}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm text-pine">
                  in {a.name} <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-2xl">Other areas we cover</h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {areas.filter((o) => o.slug !== a.slug).map((o) => (
              <li key={o.slug}>
                <Link href={`/areas/${o.slug}`} className="inline-block rounded-full border border-ink/15 px-4 py-2 text-sm transition hover:border-pine hover:bg-pine hover:text-paper">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: `Home health care in ${a.name}, Kolkata`,
            url: `${site.url}/areas/${a.slug}`,
            about: { "@id": businessId },
            spatialCoverage: { "@type": "Place", name: `${a.name}, Kolkata, West Bengal` },
          },
          breadcrumbSchema(crumbs),
        ]}
      />
    </>
  );
}
