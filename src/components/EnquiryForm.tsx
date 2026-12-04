"use client";

import { useState } from "react";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

/**
 * No server needed: the form builds a tidy WhatsApp message and opens the chat,
 * so every enquiry lands straight in the client's WhatsApp.
 */
export function EnquiryForm({ defaultService = "" }: { defaultService?: string }) {
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    if (!name || !/^[0-9+\s-]{10,15}$/.test(phone)) {
      setError("Please add your name and a valid phone number.");
      return;
    }
    setError("");
    const lines = [
      "Hello Sebaghar, I'd like to enquire about home care.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${f.get("service") || "Not sure yet"}`,
      `Area: ${f.get("area") || "-"}`,
      `Start: ${f.get("start") || "-"}`,
    ];
    const note = String(f.get("note") ?? "").trim();
    if (note) lines.push(`Patient details: ${note}`);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const field =
    "w-full rounded-xl border border-ink/15 bg-paper px-4 py-3.5 text-[0.95rem] outline-none transition placeholder:text-muted/70 focus:border-pine focus:ring-4 focus:ring-pine/10";
  const label = "mb-2 block text-sm font-medium text-ink/80";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate>
      <div>
        <label htmlFor="name" className={label}>Your name</label>
        <input id="name" name="name" autoComplete="name" required className={field} placeholder="e.g. Ananya Ghosh" />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Phone number</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required className={field} placeholder="98xxxxxxxx" />
      </div>
      <div>
        <label htmlFor="service" className={label}>What do you need?</label>
        <select id="service" name="service" defaultValue={defaultService} className={field}>
          <option value="">Not sure yet</option>
          {services.map((s) => (
            <option key={s.slug} value={s.name}>{s.name}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="area" className={label}>Area</label>
        <select id="area" name="area" defaultValue="" className={field}>
          <option value="">Select area</option>
          {areas.map((a) => (
            <option key={a.slug} value={a.name}>{a.name}</option>
          ))}
          <option value="Other area">Other area</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <span className={label}>When should care start?</span>
        <div className="flex flex-wrap gap-2">
          {["Today", "Tomorrow", "This week", "Just enquiring"].map((v, i) => (
            <label key={v} className="cursor-pointer">
              <input type="radio" name="start" value={v} defaultChecked={i === 0} className="peer sr-only" />
              <span className="inline-block rounded-full border border-ink/15 bg-paper px-4 py-2 text-sm transition peer-checked:border-pine peer-checked:bg-pine peer-checked:text-paper peer-focus-visible:ring-4 peer-focus-visible:ring-pine/20">
                {v}
              </span>
            </label>
          ))}
        </div>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="note" className={label}>About the patient <span className="font-normal text-muted">(optional)</span></label>
        <textarea id="note" name="note" rows={3} className={field} placeholder="Age, condition, recently discharged from…" />
      </div>
      {error && <p role="alert" className="text-sm text-clay sm:col-span-2">{error}</p>}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 py-4 font-medium text-white transition hover:brightness-95"
        >
          <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
        </button>
        <p className="text-sm text-muted">Opens WhatsApp with your details filled in.</p>
      </div>
    </form>
  );
}
