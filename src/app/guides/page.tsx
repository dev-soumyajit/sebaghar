import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Home Care Guides for Kolkata Families | Sebaghar",
  description:
    "Practical guides from our care desk in Mukundapur — choosing between an aya and a nurse, bringing a patient home from hospital, and renting an oxygen concentrator in Kolkata.",
  alternates: { canonical: "/guides" },
  keywords: guides.flatMap((g) => g.keywords),
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/guides" },
];

export default function GuidesPage() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="Guides"
        title={<>Straight answers for <em className="text-pine">worried families.</em></>}
        lead="Short, practical guides written from the questions families ask us on the phone every week."
      />
      <section className="pb-12">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-3">
          {guides.map((g, i) => (
            <Reveal key={g.slug} delay={i * 0.06}>
              <Link
                href={`/guides/${g.slug}`}
                className="group flex h-full flex-col rounded-[28px] border border-ink/10 bg-paper p-8 transition hover:border-pine/40 hover:shadow-[0_24px_50px_-30px_rgba(19,48,43,0.45)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">{g.readMinutes} min read</p>
                <h2 className="mt-4 font-display text-2xl leading-snug">{g.title}</h2>
                <p className="mt-4 flex-1 leading-relaxed text-muted">{g.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-pine">
                  Read guide <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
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
