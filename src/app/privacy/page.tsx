import type { Metadata } from "next";
import { PageHero } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Sebaghar",
  description: "How Sebaghar handles the information you share when you call, WhatsApp or send an enquiry.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }]}
        eyebrow="Privacy"
        title="Privacy policy"
        lead="Short version: we use your details only to arrange care for your patient, and we never sell or share them for marketing."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-3xl space-y-6 px-5 leading-relaxed text-ink/85 sm:px-8">
          <p>
            This website does not store the enquiry form on any server. When you press “Send on
            WhatsApp”, your details are placed into a WhatsApp message that you send yourself. WhatsApp&apos;s
            own privacy policy applies to that message.
          </p>
          <p>
            Information you share with us by phone or WhatsApp — such as the patient&apos;s name, condition,
            prescriptions and address — is used only to plan and provide care, and is shared only with
            the caregiver assigned to you.
          </p>
          <p>
            The map on this site is provided by Google Maps and may set cookies as described in
            Google&apos;s privacy policy.
          </p>
          <p>
            To ask us to delete your information, call {site.phoneDisplay} or email {site.email}.
          </p>
        </div>
      </section>
    </>
  );
}
