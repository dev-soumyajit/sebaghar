import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonWhatsApp, CtaBand, Eyebrow, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import { JsonLd, breadcrumbSchema, businessId } from "@/components/JsonLd";
import { getGuide, guides } from "@/lib/guides";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) return {};
  return {
    title: `${g.title} | Sebaghar`,
    description: g.description,
    keywords: g.keywords,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { type: "article", title: g.title, description: g.description, url: `/guides/${g.slug}`, publishedTime: g.published },
  };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const service = getService(g.relatedService);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: g.title, path: `/guides/${g.slug}` },
  ];
  const date = new Date(g.published).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <PageHero crumbs={crumbs} eyebrow={`Guide · ${g.readMinutes} min read`} title={g.title} lead={g.description}>
        <p className="mt-6 text-sm text-muted">
          From the Sebaghar care desk, Mukundapur · <time dateTime={g.published}>{date}</time>
        </p>
      </PageHero>

      <article className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_320px]">
          <div className="max-w-2xl space-y-12">
            {g.sections.map((sec) => (
              <Reveal key={sec.heading}>
                <section>
                  <h2 className="font-display text-3xl leading-tight">{sec.heading}</h2>
                  <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/85">
                    {sec.body.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                  {sec.list && (
                    <ul className="mt-5 space-y-3">
                      {sec.list.map((item) => (
                        <li key={item} className="flex gap-3 text-ink/85">
                          <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-clay" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </Reveal>
            ))}
            <p className="border-t border-ink/10 pt-6 text-sm text-muted">
              This guide is general information, not medical advice. Always follow your treating doctor&apos;s instructions.
            </p>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            {service && (
              <div className="rounded-[28px] bg-pine p-7 text-paper">
                <Eyebrow light>Need help now?</Eyebrow>
                <p className="mt-4 font-display text-2xl leading-snug">{service.name} in Mukundapur &amp; south-east Kolkata</p>
                <p className="mt-3 text-sm text-paper/75">{service.short}</p>
                <div className="mt-6 flex flex-col gap-3">
                  <ButtonWhatsApp text={service.whatsappText} />
                  <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-[#f2b796]">
                    About this service <ArrowIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
            <div className="rounded-[28px] border border-ink/10 bg-paper p-7">
              <Eyebrow>More guides</Eyebrow>
              <ul className="mt-4 space-y-3">
                {guides.filter((o) => o.slug !== g.slug).map((o) => (
                  <li key={o.slug}>
                    <Link href={`/guides/${o.slug}`} className="link-underline font-medium hover:text-pine">{o.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>

      <CtaBand />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.title,
            description: g.description,
            datePublished: g.published,
            dateModified: g.published,
            inLanguage: "en-IN",
            mainEntityOfPage: `${site.url}/guides/${g.slug}`,
            author: { "@type": "Organization", name: site.legalName, url: site.url },
            publisher: { "@id": businessId },
            keywords: g.keywords.join(", "),
          },
          breadcrumbSchema(crumbs),
        ]}
      />
    </>
  );
}
