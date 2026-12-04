import Link from "next/link";
import { ButtonWhatsApp } from "@/components/Blocks";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-5 py-32 text-center">
      <p className="font-display text-8xl text-pine">404</p>
      <h1 className="mt-6 font-display text-4xl">This page isn&apos;t here.</h1>
      <p className="mt-4 text-muted">But we are — day and night. Go back home, or message us directly.</p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="inline-flex items-center justify-center rounded-full border border-ink/20 px-6 py-3.5 font-medium hover:bg-ink hover:text-paper">
          Back to home
        </Link>
        <ButtonWhatsApp />
      </div>
    </section>
  );
}
