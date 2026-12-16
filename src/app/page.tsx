import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { Carousel } from "@/components/Carousel";
import { GoogleReviews } from "@/components/GoogleReviews";
import { servicePhoto } from "@/lib/photos";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/Faq";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd, faqSchema, websiteSchema } from "@/components/JsonLd";
import { ButtonWhatsApp, CtaBand, Eyebrow } from "@/components/Blocks";
import { ArrowIcon, CheckIcon, PhoneIcon, PinIcon, ServiceIcon } from "@/components/Icons";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { homeFaqs, reasons, shiftPlans, steps } from "@/lib/content";
import { guides } from "@/lib/guides";
import { site } from "@/lib/site";

const ticker = [
  "24×7 emergency nurse visit",
  "Home nursing",
  "Wound dressing",
  "IV cannulation",
  "Ryle's tube placement",
  "Colostomy bag change",
  "Patient attendant / ayah",
  "ICU setup at home",
  "Elderly care",
  "Physiotherapy",
  "Oxygen concentrator on rent",
  "Hospital bed on rent",
  "Blood test at home",
  "Newborn care",
];

const nearbyHospitals = [
  "RTIICS (Narayana)",
  "Manipal Hospitals Mukundapur (formerly AMRI)",
  "Medica Superspecialty Hospital",
  "Ruby General Hospital",
  "Peerless Hospital",
  "Fortis Hospital Anandapur",
  "KPC Medical College",
];

const urgent = [
  { slug: "emergency-nurse-visit", icon: "emergency", label: "Emergency nurse visit", note: "Day or night, at your door" },
  { slug: "wound-care-at-home", icon: "wound", label: "Wound care & dressing", note: "Surgical, bed sore, diabetic foot" },
  { slug: "iv-cannulation-at-home", icon: "drip", label: "IV cannulation", note: "Cannula, drips, IV injections" },
  { slug: "ryles-tube-insertion-at-home", icon: "tube", label: "Ryle's tube placement", note: "Insertion, re-insertion, change" },
  { slug: "colostomy-care-at-home", icon: "stoma", label: "Colostomy bag change", note: "Stoma care, leaks, training" },
] as const;

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* TICKER */}
      <div className="overflow-hidden border-y border-ink/10 bg-paper py-5" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-2xl text-ink/80">
              {t}
              <span className="h-2 w-2 rotate-45 bg-clay" />
            </span>
          ))}
        </div>
      </div>

      {/* SERVICES */}
      <section className="py-24 sm:py-32" id="services">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <Reveal>
              <Eyebrow>What we do</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-[3.4rem]">
                Everything a patient needs after the hospital, brought home.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-md text-lg text-muted lg:ml-auto">
                Pick one service or combine them — a nurse for the morning dressing, an attendant
                through the night, and an oxygen concentrator by evening.
              </p>
            </Reveal>
          </div>

          <div className="mt-14">
            <Carousel label="Our home care services">
              {services.map((s, i) => {
                const photo = servicePhoto[s.slug];
                return (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    draggable={false}
                    className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-ink/10 bg-paper transition hover:border-pine/40 hover:shadow-[0_30px_60px_-35px_rgba(19,48,43,0.55)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 1024px) 34vw, (min-width: 640px) 56vw, 84vw"
                        placeholder="blur"
                        draggable={false}
                        className="object-cover transition duration-[1.2s] ease-out group-hover:scale-105"
                        style={{ objectPosition: photo.position }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                      <span className="absolute left-5 top-5 rounded-full bg-paper/90 px-3 py-1 font-display text-sm backdrop-blur">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-paper text-pine transition-colors duration-500 group-hover:bg-clay group-hover:text-paper">
                        <ServiceIcon name={s.icon} className="h-7 w-7" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="font-display text-[1.55rem] leading-tight">{s.name}</h3>
                      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{s.short}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-pine">
                        See details
                        <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </Carousel>
          </div>
        </div>
      </section>

      {/* URGENT NURSING — procedures that can't wait till morning */}
      <section className="scroll-mt-28 pb-24 sm:pb-28" id="urgent">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="relative overflow-hidden rounded-[32px] border border-clay/25 bg-[#fbeee6] p-7 sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
              <div>
                <p className="inline-flex items-center gap-2.5 rounded-full bg-clay px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-paper">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inset-0 animate-ping-slow rounded-full bg-paper" />
                    <span className="relative h-2 w-2 rounded-full bg-paper" />
                  </span>
                  Urgent nursing · 24×7
                </p>
                <h2 className="mt-6 font-display text-4xl leading-[1.08] sm:text-5xl">
                  Tube came out at 2 am? <em className="text-clay">Call us before the emergency ward.</em>
                </h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/75">
                  A qualified nurse comes home for the problems that can&apos;t wait till morning — and
                  that don&apos;t need a tiring trip back to hospital.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={site.phoneHref}
                    className="inline-flex items-center gap-3 rounded-full bg-clay px-6 py-4 font-medium text-paper transition hover:bg-ink"
                  >
                    <PhoneIcon className="h-5 w-5" /> Call {site.phoneDisplay}
                  </a>
                  <ButtonWhatsApp text="URGENT: Hello Sebaghar, we need a nurse at home now. Patient details and problem:" />
                </div>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {urgent.map((u) => (
                  <li key={u.slug} className={u.slug === "emergency-nurse-visit" ? "sm:col-span-2" : ""}>
                    <Link
                      href={`/services/${u.slug}`}
                      className="group flex h-full items-center gap-4 rounded-2xl border border-ink/10 bg-paper p-4 transition hover:border-clay/50 hover:shadow-[0_18px_40px_-28px_rgba(19,48,43,0.5)]"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fbeee6] text-clay">
                        <ServiceIcon name={u.icon} className="h-7 w-7" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-display text-lg leading-snug">{u.label}</span>
                        <span className="block text-sm text-muted">{u.note}</span>
                      </span>
                      <ArrowIcon className="h-4 w-4 shrink-0 text-clay transition group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-10 border-t border-ink/10 pt-5 text-sm text-ink/65">
              <strong className="font-semibold text-ink/80">Not an ambulance service.</strong> For chest pain,
              breathing trouble, unconsciousness, a stroke, a fit or heavy bleeding, call <a href="tel:112" className="link-underline text-clay">112</a> or
              go to the nearest hospital emergency straight away.
            </p>
          </Reveal>
        </div>
      </section>

      {/* HOSPITAL TO HOME */}
      <section data-nav="dark" className="grain relative overflow-hidden bg-ink py-24 text-paper sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Eyebrow light>Hospital to home</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">
              Discharge from a Bypass hospital today? <em className="text-[#f2b796]">Call us before you leave.</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/70">
              We&apos;re a few minutes from the big hospitals on the EM Bypass. Send us the discharge
              summary on WhatsApp and we&apos;ll have a nurse, the bed and the oxygen ready before the
              patient reaches home.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonWhatsApp text="Hello Sebaghar, our patient is being discharged. I'll share the discharge summary." label="Share discharge summary" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <ol className="relative space-y-5">
              {[
                ["RTIICS (Narayana)", "Cardiac recovery, post-bypass and angioplasty care"],
                ["Manipal Hospitals, Mukundapur", "Post-surgery nursing, ICU step-down at home"],
                ["Medica Superspecialty", "Stroke rehab, neuro and oncology home care"],
                ["Peerless & Ruby", "Orthopaedic recovery and physiotherapy"],
              ].map(([h, t], i) => (
                <li
                  key={h}
                  className="flex items-center gap-5 rounded-2xl border border-paper/10 bg-paper/[0.04] p-5 backdrop-blur-sm transition hover:border-paper/25"
                >
                  <span className="font-display text-3xl text-[#f2b796]">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-medium">{h}</span>
                    <span className="block text-sm text-paper/60">{t}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-xs text-paper/40">
              Hospital names are for location reference only. Sebaghar is an independent home care service.
            </p>
          </Reveal>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">One phone call. That&apos;s usually all it takes.</h2>
          </Reveal>
          <div className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-clay/60 via-ink/15 to-transparent md:block" />
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.12} className="relative">
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-ink/15 bg-cream font-display text-xl">
                  {i + 1}
                </span>
                <h3 className="mt-7 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-muted">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SHIFTS */}
      <section className="bg-paper py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <Reveal>
              <Eyebrow>Shifts</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.08]">Care that fits the patient&apos;s day.</h2>
              <p className="mt-5 text-muted">
                Charges depend on the shift and who you need. We tell you the exact rate on the call —
                nothing is added later.
              </p>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-3">
              {shiftPlans.map((p, i) => (
                <Reveal
                  key={p.name}
                  delay={i * 0.08}
                  className={`flex flex-col rounded-3xl p-7 ${
                    p.featured ? "bg-pine text-paper sm:-translate-y-4" : "border border-ink/10 bg-cream"
                  }`}
                >
                  <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${p.featured ? "text-mint" : "text-clay"}`}>
                    {p.hours}
                  </p>
                  <h3 className="mt-4 font-display text-[1.7rem] leading-tight">{p.name}</h3>
                  <p className={`mt-4 flex-1 text-[0.95rem] leading-relaxed ${p.featured ? "text-paper/75" : "text-muted"}`}>
                    {p.text}
                  </p>
                  <a
                    href="#enquire"
                    className={`mt-8 inline-flex items-center gap-2 text-sm font-medium ${p.featured ? "text-[#f2b796]" : "text-pine"}`}
                  >
                    Ask today&apos;s rate <ArrowIcon className="h-4 w-4" />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow>Why families stay with us</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">
              Small things, done properly, every single shift.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={(i % 3) * 0.08} className="border-t border-ink/15 pt-6">
                <CheckIcon className="h-6 w-6 text-clay" />
                <h3 className="mt-4 font-display text-2xl">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS + MAP */}
      <section className="bg-mint-soft py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <Eyebrow>Where we work</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">
              Based in Mukundapur. Close to wherever you are in south-east Kolkata.
            </h2>
            <ul className="mt-9 flex flex-wrap gap-2.5">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/areas/${a.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-pine/20 bg-paper px-4 py-2 text-sm transition hover:border-pine hover:bg-pine hover:text-paper"
                  >
                    <PinIcon className="h-3.5 w-3.5" /> {a.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border border-pine/15 bg-paper/70 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-clay">Close to the EM Bypass hospitals</h3>
              <p className="mt-2 leading-relaxed text-ink/80">
                Families often call us on the day of discharge from {nearbyHospitals.join(", ")} — and we
                start nursing or attendant care at home the same day where we can.
              </p>
              <p className="mt-2 text-xs text-muted">Sebaghar is an independent home-care service and is not affiliated with these hospitals.</p>
            </div>
            <p className="mt-6 text-muted">
              Somewhere else in Kolkata? <a href={site.phoneHref} className="link-underline text-pine">Call and ask</a> — we&apos;ll be honest about whether we can reach on time.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="overflow-hidden rounded-[28px] border border-ink/10 bg-paper p-2 shadow-[0_30px_60px_-35px_rgba(19,48,43,0.5)]">
            <iframe
              title={`${site.name} location on Google Maps`}
              src={site.mapEmbedUrl}
              className="aspect-[4/3] w-full rounded-[22px] grayscale-[35%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
              <p className="text-sm">
                <span className="font-medium">{site.address.building}</span>, Dinesh Nagar, Mukundapur 700099
              </p>
              <a href={site.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-pine">
                Directions →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GoogleReviews />
        </div>
      </section>

      {/* BANGLA + HINDI — so local-language searches find us too */}
      <section className="bg-mint-soft py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal lang="bn" className="rounded-[28px] bg-paper p-8 sm:p-10">
            <p className="font-bangla text-sm text-clay">আমরা বাংলায় কথা বলি</p>
            <h2 className="mt-3 font-bangla text-3xl leading-snug text-ink">মুকুন্দপুরে ২৪ ঘণ্টা হোম হেলথ কেয়ার</h2>
            <p className="mt-4 font-bangla text-lg leading-relaxed text-ink/80">
              বাড়িতে নার্স, আয়া / অ্যাটেনডেন্ট, বয়স্কদের দেখাশোনা, বাড়িতে আইসিইউ সেটআপ, ফিজিওথেরাপি এবং অক্সিজেন
              কনসেনট্রেটর ভাড়া — মুকুন্দপুর, অজয়নগর, কালিকাপুর, সন্তোষপুর, গড়িয়া, যাদবপুর সহ দক্ষিণ-পূর্ব কলকাতায়।
              দিন হোক বা রাত, একটা ফোন করুন। আয়া সেন্টার, নার্সিং সার্ভিস, রোগীর দেখাশোনা আর হাসপাতাল থেকে ছুটির পর
              বাড়িতে নার্স — সবই এক জায়গায়।
            </p>
          </Reveal>
          <Reveal lang="hi" delay={0.08} className="rounded-[28px] bg-paper p-8 sm:p-10">
            <p className="text-sm text-clay">हम हिंदी में भी बात करते हैं</p>
            <h2 className="mt-3 text-3xl font-medium leading-snug text-ink">मुकुंदपुर, कोलकाता में 24 घंटे होम हेल्थ केयर</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/80">
              घर पर नर्स, आया / अटेंडेंट, बुज़ुर्गों की देखभाल, घर पर आईसीयू सेटअप, फ़िज़ियोथेरेपी और ऑक्सीजन
              कॉन्सेंट्रेटर किराए पर — मुकुंदपुर, अजय नगर, कालिकापुर, संतोषपुर, गड़िया, जादवपुर और आसपास के इलाकों में।
              दिन हो या रात, बस एक फ़ोन कीजिए। आया सेंटर, नर्सिंग सर्विस, मरीज़ की देखभाल और अस्पताल से छुट्टी के
              बाद घर पर नर्स — सब एक ही जगह।
            </p>
          </Reveal>
        </div>
      </section>

      {/* GUIDES */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              <Eyebrow>Guides from our care desk</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">Answers to what families ask us every week.</h2>
            </Reveal>
            <Link href="/guides" className="inline-flex items-center gap-2 font-medium text-pine">
              <span className="link-underline">All guides</span> <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {guides.map((g, i) => (
              <Reveal key={g.slug} delay={i * 0.06}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="group flex h-full flex-col rounded-[26px] border border-ink/10 bg-paper p-7 transition hover:border-pine/40"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">{g.readMinutes} min read</p>
                  <h3 className="mt-4 flex-1 font-display text-[1.45rem] leading-snug group-hover:text-pine">{g.title}</h3>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-pine">
                    Read <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-12">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">What families usually ask first.</h2>
            <p className="mt-5 text-muted">Didn&apos;t find yours? WhatsApp us — a person reads every message.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Faq items={homeFaqs} />
          </Reveal>
        </div>
      </section>

      {/* ENQUIRY */}
      <section id="enquire" className="scroll-mt-24 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 rounded-[32px] border border-ink/10 bg-sand/50 p-7 sm:p-12 lg:grid-cols-[1fr_1.5fr] lg:p-16">
            <Reveal>
              <Eyebrow>Enquire</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.08]">Tell us a little. We&apos;ll call you back.</h2>
              <p className="mt-5 leading-relaxed text-muted">
                Fill this in and it opens WhatsApp with the details ready to send. Prefer to talk?
                Call <a href={site.phoneHref} className="link-underline text-pine">{site.phoneDisplay}</a> — any time.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <EnquiryForm />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd data={[websiteSchema(), faqSchema(homeFaqs)]} />
    </>
  );
}
