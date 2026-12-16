export const homeFaqs = [
  {
    q: "Are you really available at night?",
    a: "Yes. Our phone and WhatsApp are answered 24 hours a day, including Sundays and holidays. If a patient comes home late at night or a night attendant doesn't turn up, call us and we'll sort it out.",
  },
  {
    q: "How quickly can someone reach our home?",
    a: "For Mukundapur, Ajoy Nagar, Kalikapur and nearby areas, a nurse visit can usually be arranged the same day. Longer shifts and home ICU setups are typically arranged within 24 hours of confirmation.",
  },
  {
    q: "Which areas of Kolkata do you cover?",
    a: "We are based in Mukundapur and mainly serve south-east Kolkata — Ajoy Nagar, Kalikapur, Santoshpur, Nayabad, Pancha Sayar, Survey Park, Patuli, Garia, Kasba, Anandapur, Jadavpur, Baghajatin and Haltu. For other areas, ask us and we'll tell you honestly if we can manage.",
  },
  {
    q: "How are charges decided?",
    a: "Charges depend on the type of care (nurse, attendant or physiotherapist) and the shift length — single visit, 12 hours or 24 hours. We tell you the full rate on the call, before anyone is sent. No hidden extras.",
  },
  {
    q: "Is there an aya centre or nursing bureau near Mukundapur?",
    a: "Yes — Sebaghar works from Prahallad Bhavan, Dinesh Nagar, Mukundapur, close to RTIICS and Manipal Hospitals on the EM Bypass. We send trained aya / attendants, nurses and physiotherapists, and rent out medical equipment, 24 hours a day.",
  },
  {
    q: "Can you send a nurse after discharge from Medica, RTIICS or Manipal Hospitals Mukundapur?",
    a: "Yes. Our office is in Dinesh Nagar, Mukundapur, a few minutes from RTIICS, Manipal Hospitals (formerly AMRI) and Medica on the EM Bypass. Share the discharge summary on WhatsApp and we can usually start home nursing or attendant care the same day. We are an independent service, not part of any hospital.",
  },
  {
    q: "Is Sebaghar the same as 24×7 Health Care Services on Google Maps?",
    a: "Yes. Sebaghar is the website of 24×7 Health Care Services (২৪×৭ হেলথ কেয়ার সার্ভিসেস) in Dinesh Nagar, Mukundapur — the same team, phone number and address.",
  },
  {
    q: "Can a nurse come at night for a Ryle's tube, catheter or colostomy problem?",
    a: "Yes. Call us at any hour — we send a qualified nurse for Ryle's tube re-insertion, catheter change, IV cannula, colostomy bag change and wound dressing. For chest pain, breathing trouble or unconsciousness, call 112 or go to hospital immediately.",
  },
  {
    q: "Do you provide a nurse or attendant for one night only?",
    a: "Yes. You can book a single 12-hour night shift (8 pm – 8 am) — useful the first night after discharge or when the family needs a night's rest.",
  },
  {
    q: "What if we're not happy with the caregiver?",
    a: "Tell us. We'll talk to you, understand what went wrong and arrange a replacement. Families stay with us because we listen.",
  },
  {
    q: "Can I see the caregiver's ID and qualification?",
    a: "Yes. We share the caregiver's name, photo, ID and qualification details before the first shift.",
  },
];

/**
 * Paste real Google reviews here (with the reviewer's permission / as shown on Google).
 * The reviews section only shows cards when this list has entries — otherwise it shows
 * a "read our reviews on Google" block. Never add made-up reviews.
 */
export const reviews: { name: string; area: string; text: string; rating: number }[] = [];

export const steps = [
  {
    title: "Call or WhatsApp us",
    text: "Tell us about the patient — condition, doctor's advice, and what kind of help you need. A prescription or discharge summary photo helps.",
  },
  {
    title: "We plan the care",
    text: "We suggest the right person — nurse, attendant or physio — and the shift length, and tell you the charges upfront.",
  },
  {
    title: "Care starts at home",
    text: "The caregiver arrives with ID. We stay on call for the whole duration and check in with your family regularly.",
  },
];

export const shiftPlans = [
  {
    name: "Single visit",
    hours: "30–60 min",
    text: "Injection, dressing, catheter or Ryle's tube change, sample collection, physio session.",
  },
  {
    name: "12-hour shift",
    hours: "Day or night",
    text: "A nurse or attendant for the day (8am–8pm) or the night (8pm–8am). The most common choice after discharge.",
    featured: true,
  },
  {
    name: "24-hour live-in",
    hours: "Round the clock",
    text: "A live-in attendant, or two nurses in rotation, for bedridden and critical patients.",
  },
];

export const reasons = [
  {
    title: "We pick up at 3 am too",
    text: "A real person answers the phone at any hour, not an IVR menu.",
  },
  {
    title: "Rates told before we send anyone",
    text: "You know the full charge for the shift on the first call.",
  },
  {
    title: "Caregivers from the neighbourhood",
    text: "Most of our staff live in south-east Kolkata, so they're on time even when the Bypass isn't.",
  },
  {
    title: "Replacement without an argument",
    text: "If someone doesn't suit your family, we change them.",
  },
  {
    title: "Updates on WhatsApp",
    text: "Daily notes on meals, medicines and readings for family members who can't be there.",
  },
  {
    title: "Bangla, Hindi, English",
    text: "Caregivers who can talk comfortably with your parents in their own language.",
  },
];
