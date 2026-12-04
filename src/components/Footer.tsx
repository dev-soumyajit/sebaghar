import Link from "next/link";
import { Logo } from "./Logo";
import { PhoneIcon, PinIcon, WhatsAppIcon, ClockIcon } from "./Icons";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { fullAddress, site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer data-nav="dark" className="grain relative overflow-hidden bg-ink pb-24 pt-20 text-paper/80 md:pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-sm leading-relaxed">
              Nurses, attendants, physiotherapy and ICU setups at home — run from Mukundapur
              for families across south-east Kolkata. Phone and WhatsApp answered round the clock.
            </p>
            <p className="mt-4 font-bangla text-lg text-mint/90" lang="bn">
              আপনার পাশে, দিন-রাত।
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">Services</h3>
            <ul className="mt-5 space-y-2.5 text-[0.95rem]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link className="link-underline hover:text-paper" href={`/services/${s.slug}`}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">Areas we serve</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-[0.95rem] lg:grid-cols-1">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link className="link-underline hover:text-paper" href={`/areas/${a.slug}`}>
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">Reach us</h3>
            <address className="mt-5 space-y-4 not-italic text-[0.95rem]">
              <a href={site.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-paper">
                <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
                <span>
                  {fullAddress}
                  <span className="mt-1 block text-sm text-paper/55">{site.address.landmark}</span>
                </span>
              </a>
              <a href={site.phoneHref} className="flex items-center gap-3 hover:text-paper">
                <PhoneIcon className="h-5 w-5 text-clay" /> {site.phoneDisplay}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-paper">
                <WhatsAppIcon className="h-5 w-5 text-clay" /> WhatsApp us
              </a>
              <p className="flex items-center gap-3">
                <ClockIcon className="h-5 w-5 text-clay" /> Open 24 hours, all 7 days
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-paper/10 pt-8 text-sm text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© <CopyrightYear /> {site.legalName}. Mukundapur, Kolkata.</p>
          <div className="flex gap-6">
            <Link href="/guides" className="hover:text-paper">Guides</Link>
            <Link href="/about" className="hover:text-paper">About</Link>
            <Link href="/contact" className="hover:text-paper">Contact</Link>
            <Link href="/privacy" className="hover:text-paper">Privacy</Link>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 right-0 select-none font-display text-[22vw] font-semibold leading-none text-paper/[0.035] md:text-[15vw]"
      >
        24×7
      </div>
    </footer>
  );
}

/** Year is baked in at build time and refreshed with each deploy. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
