/**
 * Search phrases people in Kolkata actually type, per page. They are used in each page's
 * <meta name="keywords"> and, more importantly, the `aliases` are shown on the page as
 * plain text ("Also called …") so the words appear naturally in the content.
 * Keep it honest: only phrases that describe what the page really offers.
 */

export const siteKeywords = [
  "24x7 health care services",
  "24*7 health care services Kolkata",
  "24x7 health care Mukundapur",
  "24 hours health care service Kolkata",
  "home health care Kolkata",
  "home care service Kolkata",
  "24 hours home care Kolkata",
  "home nursing service Kolkata",
  "nurse at home Kolkata",
  "aya centre Kolkata",
  "aya centre Mukundapur",
  "aya service near me",
  "patient care service at home",
  "home care near EM Bypass",
  "home health care Mukundapur",
  "24×7 Health Care Services Mukundapur",
  "Sebaghar",
  "Sebaghar Kolkata",
  "nursing agency Kolkata",
  "nursing bureau Kolkata",
  "home care agency Kolkata",
  "caretaker service Kolkata",
  "home nurse near me",
  "nurse service near Mukundapur",
  "24 hour nursing service Kolkata",
  "bedridden patient care at home Kolkata",
  "old age care at home Kolkata",
  "home nursing near Medica Mukundapur",
  "home nursing near RTIICS",
  "nurse after hospital discharge Kolkata",
  "আয়া সেন্টার কলকাতা",
  "বাড়িতে নার্স মুকুন্দপুর",
  "आया सेंटर कोलकाता",
];

export const serviceSeo: Record<string, { aliases: string[]; keywords: string[] }> = {
  "home-nursing-care": {
    aliases: ["nurse at home", "home nurse", "private nurse", "night nurse", "GNM nurse at home", "nursing agency", "nursing bureau", "injection at home", "dressing at home"],
    keywords: [
      "home nursing Kolkata",
      "nurse at home Mukundapur",
      "24 hour nurse at home Kolkata",
      "night nurse Kolkata",
      "private nurse for patient at home",
      "injection at home Kolkata",
      "wound dressing at home Kolkata",
      "catheter change at home",
      "Ryle's tube insertion at home",
    ],
  },
  "patient-attendant": {
    aliases: ["aya", "ayah", "aya centre", "caretaker", "patient care taker", "male attendant", "female attendant", "live-in attendant"],
    keywords: [
      "aya centre Kolkata",
      "aya centre Mukundapur",
      "ayah service Kolkata",
      "patient attendant Kolkata",
      "caretaker for patient at home Kolkata",
      "24 hour attendant for patient",
      "male attendant for patient Kolkata",
      "bedridden patient care at home",
    ],
  },
  "elderly-care": {
    aliases: ["old age care at home", "senior citizen care", "caretaker for elderly", "geriatric care at home", "companion for parents"],
    keywords: [
      "elderly care at home Kolkata",
      "old age care at home Kolkata",
      "senior citizen care Kolkata",
      "caretaker for old parents Kolkata",
      "elderly care for NRI parents Kolkata",
      "geriatric care at home",
    ],
  },
  "icu-setup-at-home": {
    aliases: ["home ICU", "ICU at home", "critical care at home", "ventilator care at home", "tracheostomy care at home"],
    keywords: [
      "ICU setup at home Kolkata",
      "home ICU Kolkata",
      "critical care at home Kolkata",
      "ICU nurse at home Kolkata",
      "tracheostomy care at home Kolkata",
    ],
  },
  "physiotherapy-at-home": {
    aliases: ["home physio", "physiotherapist home visit", "stroke rehabilitation", "knee replacement physio", "paralysis physiotherapy"],
    keywords: [
      "physiotherapy at home Kolkata",
      "physiotherapist home visit Kolkata",
      "physiotherapy at home Mukundapur",
      "stroke rehabilitation at home Kolkata",
      "paralysis physiotherapy at home",
      "knee replacement physiotherapy at home",
    ],
  },
  "medical-equipment-rental": {
    aliases: ["oxygen concentrator on rent", "hospital bed on rent", "wheelchair on rent", "BiPAP on rent", "air mattress on rent"],
    keywords: [
      "oxygen concentrator on rent Kolkata",
      "hospital bed on rent Kolkata",
      "medical equipment on rent Kolkata",
      "BiPAP on rent Kolkata",
      "wheelchair on rent Kolkata",
      "air bed for bed sore on rent",
      "suction machine on rent Kolkata",
    ],
  },
  "mother-and-baby-care": {
    aliases: ["japa maid", "newborn baby care", "baby care nanny", "postnatal care at home", "mother care after delivery"],
    keywords: [
      "newborn baby care at home Kolkata",
      "japa maid Kolkata",
      "baby care nanny Kolkata",
      "postnatal care at home Kolkata",
      "mother and baby care after delivery",
    ],
  },
  "lab-tests-at-home": {
    aliases: ["blood test at home", "home sample collection", "pathology at home", "lab test at home"],
    keywords: [
      "blood test at home Kolkata",
      "home sample collection Kolkata",
      "blood test at home Mukundapur",
      "pathology lab test at home Kolkata",
    ],
  },
  "emergency-nurse-visit": {
    aliases: ["emergency nurse at home", "urgent nurse visit", "night nurse visit", "nurse on call 24 hours", "home visit nurse at night"],
    keywords: [
      "emergency nurse at home Kolkata",
      "24 hour nurse home visit Kolkata",
      "urgent nurse visit Mukundapur",
      "nurse at night Kolkata",
      "catheter change at home at night",
      "home nursing emergency Kolkata",
    ],
  },
  "wound-care-at-home": {
    aliases: ["wound dressing at home", "bed sore dressing", "pressure ulcer care", "diabetic foot dressing", "suture removal at home"],
    keywords: [
      "wound dressing at home Kolkata",
      "wound care at home Mukundapur",
      "bed sore dressing at home Kolkata",
      "diabetic foot wound dressing Kolkata",
      "stitch removal at home Kolkata",
      "dressing nurse at home",
    ],
  },
  "iv-cannulation-at-home": {
    aliases: ["cannula at home", "IV drip at home", "saline at home", "IV injection at home", "IV antibiotics at home"],
    keywords: [
      "IV cannulation at home Kolkata",
      "IV drip at home Kolkata",
      "saline drip at home Mukundapur",
      "IV injection at home Kolkata",
      "cannula insertion at home",
      "IV antibiotics at home Kolkata",
    ],
  },
  "ryles-tube-insertion-at-home": {
    aliases: ["Ryles tube", "rice tube", "NG tube insertion", "nasogastric tube at home", "feeding tube change"],
    keywords: [
      "Ryles tube insertion at home Kolkata",
      "Ryle's tube change at home",
      "NG tube insertion at home Kolkata",
      "nasogastric tube at home Mukundapur",
      "feeding tube nurse at home",
      "rice tube insertion at home",
    ],
  },
  "colostomy-care-at-home": {
    aliases: ["colostomy bag change", "stoma care", "ileostomy bag change", "urostomy care", "ostomy nurse at home"],
    keywords: [
      "colostomy bag change at home Kolkata",
      "stoma care nurse Kolkata",
      "ileostomy care at home Kolkata",
      "colostomy care Mukundapur",
      "ostomy nurse at home",
    ],
  },
  "post-surgery-care-at-home": {
    aliases: ["post operative care", "after surgery care", "post discharge care", "recovery care at home"],
    keywords: [
      "post operative care at home Kolkata",
      "after surgery care at home Kolkata",
      "post discharge nursing care Kolkata",
      "post hospital care at home",
    ],
  },
  "palliative-care-at-home": {
    aliases: ["cancer patient care at home", "end of life care", "terminal care at home", "comfort care"],
    keywords: [
      "palliative care at home Kolkata",
      "cancer patient care at home Kolkata",
      "end of life care at home Kolkata",
      "nurse for cancer patient at home",
    ],
  },
  "dementia-care-at-home": {
    aliases: ["Alzheimer's care", "memory care", "Parkinson's care at home", "care for confused elderly"],
    keywords: [
      "dementia care at home Kolkata",
      "Alzheimer patient care Kolkata",
      "Parkinson patient care at home Kolkata",
      "caretaker for dementia patient",
    ],
  },
};

export const verification = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || undefined,
};
