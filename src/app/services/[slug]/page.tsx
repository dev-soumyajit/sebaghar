import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonCall, ButtonWhatsApp, CtaBand, Eyebrow, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/Faq";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CheckIcon, ServiceIcon } from "@/components/Icons";
import { JsonLd, breadcrumbSchema, businessId, faqSchema } from "@/components/JsonLd";
import { getService, services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { site } from "@/lib/site";
import { servicePhoto } from "@/lib/photos";
import { serviceSeo, siteKeywords } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const title = s.seoTitle.includes("Sebaghar") ? s.seoTitle : `${s.seoTitle} | Sebaghar`;
  return {
    title,
    description: s.seoDescription,
    keywords: [...(serviceSeo[s.slug]?.keywords ?? []), ...siteKeywords.slice(0, 4)],
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title, description: s.seoDescription, url: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: s.name, path: `/services/${s.slug}` },
  ];
  const photo = servicePhoto[s.slug];
  const others = services.filter((o) => o.slug !== s.slug).slice(0, 4);

  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow={`${s.name} · Mukundapur, Kolkata`}
        title={s.name}
        lead={s.short}
      >
        {serviceSeo[s.slug] && (
          <p className="mt-5 text-sm text-muted">
            <span className="font-medium text-ink/70">Also called:</span> {serviceSeo[s.slug].aliases.join(" · ")}
          </p>
        )}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonWhatsApp text={s.whatsappText} label="Book on WhatsApp" />
          <ButtonCall />
        </div>
      </PageHero>

      <section className="px-5 pb-20 sm:px-8">
        <Reveal className="relative mx-auto aspect-[16/10] max-w-7xl overflow-hidden rounded-[32px] sm:aspect-[21/9]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover"
            style={{ objectPosition: photo.position }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/45 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 flex items-center gap-3 rounded-full bg-paper/90 py-2 pl-2 pr-5 backdrop-blur sm:bottom-8 sm:left-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pine text-paper">
              <ServiceIcon name={s.icon} className="h-6 w-6" />
            </span>
            <span className="text-sm font-medium">Available 24×7 across south-east Kolkata</span>
          </div>
        </Reveal>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Reveal className="space-y-5 text-lg leading-relaxed text-ink/85">
              {s.intro.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="font-display text-3xl">What&apos;s included</h2>
              <ul className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {s.includes.map((x) => (
                  <li key={x} className="flex gap-3 border-b border-ink/10 pb-4">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="font-display text-3xl">Questions about {s.name.toLowerCase()}</h2>
              <div className="mt-6">
                <Faq items={s.faqs} />
              </div>
            </Reveal>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal className="rounded-[28px] bg-pine p-8 text-paper">
              <ServiceIcon name={s.icon} className="h-12 w-12 text-[#f2b796]" />
              <h2 className="mt-6 font-display text-2xl">Usually right for</h2>
              <ul className="mt-5 space-y-3 text-paper/80">
                {s.goodFor.map((g) => (
                  <li key={g} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f2b796]" />
                    {g}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="rounded-[28px] border border-ink/10 bg-paper p-8">
              <Eyebrow>Available in</Eyebrow>
              <p className="mt-4 leading-relaxed text-muted">
                {areas.map((a, i) => (
                  <span key={a.slug}>
                    <Link href={`/areas/${a.slug}`} className="link-underline text-ink hover:text-pine">{a.name}</Link>
                    {i < areas.length - 1 ? ", " : ""}
                  </span>
                ))}{" "}
                and nearby areas of Kolkata.
              </p>
            </Reveal>
          </aside>
        </div>
      </section>

      <section id="enquire" className="scroll-mt-24 px-5 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[32px] border border-ink/10 bg-sand/50 p-7 sm:p-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Eyebrow>Book {s.name.toLowerCase()}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">Send the details, we&apos;ll confirm by call.</h2>
          </div>
          <EnquiryForm defaultService={s.name} />
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-3xl">Other services</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="group rounded-3xl border border-ink/10 bg-paper p-6 transition hover:border-pine/40">
                <ServiceIcon name={o.icon} className="h-8 w-8 text-pine" />
                <p className="mt-5 font-display text-xl group-hover:text-pine">{o.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.name,
            serviceType: s.name,
            alternateName: serviceSeo[s.slug]?.aliases,
            description: s.seoDescription,
            url: `${site.url}/services/${s.slug}`,
            provider: { "@id": businessId },
            image: `${site.url}${photo.src.src}`,
            areaServed: areas.map((a) => ({ "@type": "Place", name: `${a.name}, Kolkata` })),
            availableChannel: {
              "@type": "ServiceChannel",
              servicePhone: site.phoneHref.replace("tel:", ""),
              availableLanguage: site.languages,
            },
          },
          breadcrumbSchema(crumbs),
          faqSchema(s.faqs),
        ]}
      />
    </>
  );
}
