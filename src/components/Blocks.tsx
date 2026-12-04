import Link from "next/link";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { site, whatsappLink } from "@/lib/site";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] ${
        light ? "text-mint" : "text-clay"
      }`}
    >
      <span className={`h-px w-7 ${light ? "bg-mint/60" : "bg-clay/60"}`} />
      {children}
    </p>
  );
}

export function ButtonWhatsApp({ text, label = "WhatsApp us" }: { text?: string; label?: string }) {
  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 py-3.5 font-medium text-white transition hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(31,168,85,0.8)]"
    >
      <WhatsAppIcon className="h-5 w-5" />
      {label}
    </a>
  );
}

export function ButtonCall({ light = false }: { light?: boolean }) {
  return (
    <a
      href={site.phoneHref}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full border px-6 py-3.5 font-medium transition hover:-translate-y-0.5 ${
        light
          ? "border-paper/30 text-paper hover:bg-paper hover:text-ink"
          : "border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-paper"
      }`}
    >
      <PhoneIcon className="h-4.5 w-4.5" />
      Call {site.phoneDisplay}
    </a>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-ink">{it.name}</span>
            ) : (
              <Link href={it.path} className="link-underline hover:text-ink">{it.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  children,
}: {
  crumbs: { name: string; path: string }[];
  eyebrow: string;
  title: React.ReactNode;
  lead: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Breadcrumbs items={crumbs} />
        <Reveal className="mt-10 max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-display text-[2.6rem] leading-[1.05] sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{lead}</p>
          {children}
        </Reveal>
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 300 300"
        className="pointer-events-none absolute -right-24 -top-10 hidden h-[420px] w-[420px] text-pine/[0.07] lg:block"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M${30 + i * 20} 300 V${150} a${120 - i * 20} ${120 - i * 20} 0 0 1 ${240 - i * 40} 0 V300`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        ))}
      </svg>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="px-5 py-20 sm:px-8">
      <Reveal data-nav="dark" className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-pine px-7 py-14 text-paper sm:px-14 sm:py-20">
        <div className="relative z-10 grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow light>No hour is too late to call</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">
              Someone at home needs care tonight?{" "}
              <em className="text-[#f2b796]">We&apos;re awake.</em>
            </h2>
            <p className="mt-5 max-w-xl text-paper/75">
              Tell us what the doctor has advised. We&apos;ll tell you who we can send, by when, and
              what it costs — on the same call.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
            <ButtonWhatsApp />
            <ButtonCall light />
          </div>
        </div>
        <svg aria-hidden="true" viewBox="0 0 600 120" className="absolute -bottom-2 left-0 w-[140%] text-paper/10 sm:w-full">
          <path
            d="M0 70h140l14-30 22 60 18-46 12 16h120l14-30 22 60 18-46 12 16h188"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </Reveal>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 font-medium text-pine">
      <span className="link-underline">{children}</span>
      <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
    </Link>
  );
}
