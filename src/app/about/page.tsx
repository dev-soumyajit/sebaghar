import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, Eyebrow, PageHero } from "@/components/Blocks";
import { Reveal } from "@/components/Reveal";
import { JsonLd, breadcrumbSchema } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "About Sebaghar | 24×7 Home Health Care from Mukundapur, Kolkata",
  description:
    "Sebaghar (formerly listed as 24×7 Health Care Services) is a home health care team in Dinesh Nagar, Mukundapur, looking after patients and elders across south-east Kolkata.",
  alternates: { canonical: "/about" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

const values = [
  ["Answer the phone", "Illness doesn't keep office hours. Neither do we. Someone picks up at 2 pm and at 2 am."],
  ["Say the price first", "Families are already stressed. The rate is told upfront, and it doesn't change halfway."],
  ["Treat them like ours", "Our caregivers are trained to look after your father or mother the way they'd look after their own."],
  ["Listen when it isn't working", "If a caregiver isn't right for the family, we change them — without a fuss."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="About us"
        title={<>A care desk in Mukundapur that <em className="text-pine">never closes.</em></>}
        lead={`${site.name} — সেবাঘর, “a home of care” — started as ${site.alternateName}, a small team in Dinesh Nagar helping neighbours who'd just brought a patient home from the hospitals on the Bypass.`}
      />

      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="font-bangla text-6xl text-pine/90 sm:text-7xl" lang="bn">{site.nameBangla}</p>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-muted">Seba · care &nbsp;/&nbsp; Ghar · home</p>
            <div className="relative mt-10 aspect-[4/5] max-w-sm overflow-hidden rounded-t-[999px] rounded-b-[28px]">
              <Image
                src={photos.elderlyCouple.src}
                alt={photos.elderlyCouple.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 384px, 90vw"
                className="object-cover"
                style={{ objectPosition: photos.elderlyCouple.position }}
              />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="space-y-5 text-lg leading-relaxed text-ink/85">
            <p>
              Most calls we get start the same way: a patient is coming home, the family is relieved —
              and then, quietly, worried. Who will give the injections? What if the oxygen runs low at
              night? What if the attendant doesn&apos;t turn up?
            </p>
            <p>
              We exist to answer those questions. We arrange nurses, trained attendants,
              physiotherapists and medical equipment, and we stay on call for as long as the patient
              needs us — a single dressing or several months of round-the-clock care.
            </p>
            <p>
              Being based in Mukundapur means we&apos;re close to the families we serve, and close to the
              hospitals they&apos;ve just come from. Most of our caregivers live in south-east Kolkata too.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8">
        <Reveal className="relative mx-auto aspect-[16/9] max-w-7xl overflow-hidden rounded-[32px] sm:aspect-[21/8]">
          <Image
            src={photos.family.src}
            alt={photos.family.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover"
            style={{ objectPosition: photos.family.position }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <p className="absolute bottom-6 left-6 right-6 max-w-2xl font-display text-2xl leading-snug text-paper sm:bottom-10 sm:left-10 sm:text-4xl">
            Every family wants their elders cared for at home. We make that possible.
          </p>
        </Reveal>
      </section>

      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Eyebrow>What we hold ourselves to</Eyebrow>
          </Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 2) * 0.08} className="flex gap-6">
                <span className="font-display text-5xl leading-none text-clay/80">{i + 1}</span>
                <div>
                  <h2 className="font-display text-2xl">{t}</h2>
                  <p className="mt-2 leading-relaxed text-muted">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
