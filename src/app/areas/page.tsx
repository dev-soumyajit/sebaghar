import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { ArrowIcon } from "@/components/Icons";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { areas } from "@/lib/areas";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Areas We Serve | Home Health Care in South-East Kolkata | Sebaghar",
  description:
    "Sebaghar provides 24×7 home nursing and patient care in Mukundapur, Ajoy Nagar, Kalikapur, Santoshpur, Nayabad, Pancha Sayar, Survey Park, Patuli, Garia, Kasba, Anandapur, Jadavpur, Baghajatin and Haltu.",
  alternates: { canonical: "/areas" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Areas", path: "/areas" },
];

export default function AreasPage() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="Areas we serve"
        title={<>Close by, <em className="text-pine">when it matters.</em></>}
        lead="We work from Dinesh Nagar, Mukundapur and keep most of our caregivers within south-east Kolkata, so help reaches quickly — even late at night."
      />
      <section className="pb-12">
        <div className="mx-auto grid max-w-7xl gap-px overflow-hidden rounded-[28px] border border-ink/10 bg-ink/10 px-0 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.05} className="bg-paper">
              <Link href={`/areas/${a.slug}`} className="group flex h-full flex-col p-8 transition hover:bg-mint-soft">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-3xl">{a.name}</h2>
                  <ArrowIcon className="h-5 w-5 text-pine transition group-hover:translate-x-1" />
                </div>
                <p className="mt-4 line-clamp-3 leading-relaxed text-muted">{a.blurb}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-7xl px-5 text-muted sm:px-8">
          Not on the list? <a href={site.phoneHref} className="link-underline text-pine">Call us</a> — we may still be able to help.
        </p>
      </section>
      <CtaBand />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
