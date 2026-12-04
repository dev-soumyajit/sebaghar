export type Guide = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  published: string; // ISO date
  readMinutes: number;
  relatedService: string;
  sections: { heading: string; body: string[]; list?: string[] }[];
};

export const guides: Guide[] = [
  {
    slug: "aya-attendant-or-nurse",
    title: "Aya, attendant or nurse? Choosing the right home care in Kolkata",
    description:
      "What an aya (patient attendant) does, what a home nurse does, and how to decide which one your patient needs after hospital discharge in Kolkata.",
    keywords: ["aya or nurse at home", "difference between aya and nurse", "aya centre Kolkata", "home nurse vs attendant"],
    published: "2026-12-04",
    readMinutes: 5,
    relatedService: "patient-attendant",
    sections: [
      {
        heading: "Why the choice matters",
        body: [
          "When a patient comes home from hospital in Kolkata, the first call most families make is to an aya centre. Sometimes that's exactly right. Sometimes the patient actually needs a nurse — and an untrained person ends up handling an IV line or a wound they shouldn't.",
          "Choosing correctly keeps the patient safe and keeps costs sensible: you don't pay for a nurse when an attendant is enough, and you don't risk an attendant doing a nurse's job.",
        ],
      },
      {
        heading: "What an aya / patient attendant does",
        body: ["A trained attendant (often called an aya or ayah in Kolkata) looks after the patient's daily needs:"],
        list: [
          "Bathing, sponge bath, oral care and grooming",
          "Diaper change and toileting",
          "Feeding, including Ryle's tube feeds if trained",
          "Turning the patient every two hours to prevent bed sores",
          "Helping the patient sit, stand and walk",
          "Giving tablets on time from a chart prepared by the family or nurse",
        ],
      },
      {
        heading: "What a home nurse does",
        body: ["A qualified nurse (GNM or B.Sc Nursing) handles clinical work that needs training and judgement:"],
        list: [
          "Injections — IM, IV, insulin and blood thinners",
          "IV drips and cannula care",
          "Wound, surgical and bed-sore dressing",
          "Catheter and Ryle's tube insertion",
          "Tracheostomy and suction care",
          "Monitoring vitals and recognising when to call the doctor",
        ],
      },
      {
        heading: "A simple way to decide",
        body: [
          "Look at the discharge summary. If it lists injections, IV fluids, dressings, a catheter, a Ryle's tube or a tracheostomy, you need a nurse — at least for visits. If the patient mainly needs help with daily activities, a trained attendant is usually enough.",
          "Many families use both: an attendant for the 12- or 24-hour shift, and a nurse who visits once or twice a day for injections and dressings. It's often the most practical and affordable arrangement.",
        ],
      },
      {
        heading: "Questions to ask any aya centre or agency",
        body: [],
        list: [
          "Will you share the caregiver's name, photo, ID and training before the first shift?",
          "What happens if the caregiver takes leave or doesn't suit us?",
          "Is the rate fixed for the shift, with nothing added later?",
          "Can I reach someone at night if there's a problem?",
        ],
      },
    ],
  },
  {
    slug: "bringing-patient-home-from-hospital",
    title: "Bringing a patient home from hospital: a checklist for Kolkata families",
    description:
      "A practical discharge checklist — what to ask the doctor, what to arrange at home, and what equipment and care you may need — for families bringing a patient home in Kolkata.",
    keywords: ["patient discharge checklist", "care after hospital discharge Kolkata", "home care after discharge", "post discharge care at home"],
    published: "2026-12-04",
    readMinutes: 6,
    relatedService: "post-surgery-care-at-home",
    sections: [
      {
        heading: "Before you leave the hospital",
        body: ["Discharge day is rushed. Ask these questions before you leave the ward:"],
        list: [
          "What medicines, at what times, and for how many days?",
          "Are there injections, dressings, a catheter or a feeding tube to manage at home?",
          "Does the patient need oxygen? At what flow (litres per minute)?",
          "When is the follow-up visit, and which tests are needed before it?",
          "What warning signs mean we should come back immediately?",
        ],
      },
      {
        heading: "Get the room ready",
        body: [
          "Choose a ground-floor or lift-accessible room if possible — many older houses in south Kolkata have narrow stairs. Clear a path to the bathroom, keep a night light on, and put the bed against a wall so the patient can't roll off.",
          "If the patient will be in bed for most of the day, a hospital bed with side rails and an air mattress makes turning, feeding and changing much easier — and prevents bed sores.",
        ],
      },
      {
        heading: "Equipment you may need",
        body: ["Rent rather than buy for short recoveries. Common items:"],
        list: [
          "Hospital bed (manual or motorised) and air mattress",
          "Oxygen concentrator, with a cylinder as backup during power cuts",
          "Wheelchair, walker or commode chair",
          "Pulse oximeter, BP machine and glucometer",
          "Suction machine or BiPAP, if the doctor advises",
        ],
      },
      {
        heading: "Decide who will care for the patient",
        body: [
          "Be honest about what the family can manage. Night care is usually the hardest part. A nurse handles injections and dressings; a trained attendant handles bathing, feeding and turning. Arrange this before discharge, not after the first sleepless night.",
        ],
      },
      {
        heading: "The first 72 hours",
        body: [
          "Keep a simple written chart: medicines given, BP, sugar, oxygen level, food, urine and stool. It helps the doctor at the follow-up visit and helps you notice problems early. Call the doctor immediately for breathlessness, chest pain, high fever, confusion, bleeding or a sudden drop in oxygen level.",
        ],
      },
    ],
  },
  {
    slug: "oxygen-concentrator-on-rent-kolkata",
    title: "Renting an oxygen concentrator in Kolkata: what to check",
    description:
      "How to rent an oxygen concentrator at home in Kolkata — 5L vs 10L, power cuts, backup cylinders, purity, and safety tips for patients and families.",
    keywords: ["oxygen concentrator on rent Kolkata", "5 litre vs 10 litre oxygen concentrator", "oxygen concentrator rent near me", "home oxygen Kolkata"],
    published: "2026-12-04",
    readMinutes: 4,
    relatedService: "medical-equipment-rental",
    sections: [
      {
        heading: "Start with the doctor's prescription",
        body: [
          "The doctor will say how much oxygen the patient needs, in litres per minute (LPM), and for how many hours a day. That decides which concentrator you need. Never adjust the flow yourself.",
        ],
      },
      {
        heading: "5 litre or 10 litre?",
        body: [
          "A 5L concentrator suits most patients who need up to about 5 LPM — common in COPD and recovery after hospital. A 10L machine is for patients who need higher flow. A bigger machine isn't automatically better: it's heavier, louder and uses more electricity.",
        ],
      },
      {
        heading: "Plan for power cuts",
        body: [
          "A concentrator stops working without electricity. Keep a filled oxygen cylinder as backup, and consider an inverter or UPS for the concentrator's socket. Ask the rental provider to show you how to switch over quickly.",
        ],
      },
      {
        heading: "What to check on delivery",
        body: [],
        list: [
          "The machine is clean and the filters have been changed",
          "Oxygen purity indicator shows normal (usually above 90%)",
          "A new nasal cannula or mask for your patient — never a used one",
          "Humidifier bottle filled with distilled water up to the mark",
          "Someone shows you how to start, stop and set the flow",
        ],
      },
      {
        heading: "Safety at home",
        body: [
          "Keep the concentrator in a ventilated spot, at least a foot from walls and curtains. No smoking, agarbatti, diyas or gas stove near the patient while oxygen is running. Check the patient's oxygen level with a pulse oximeter a few times a day and note it down for the doctor.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
