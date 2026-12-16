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
      "A discharge checklist for Kolkata families — what to ask the doctor, how to prepare the room, which equipment to rent and who will care for the patient.",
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
  {
    slug: "bed-sore-care-at-home",
    title: "Bed sores at home: how to prevent and care for them in a bedridden patient",
    description:
      "Why bed sores (pressure ulcers) happen, the early signs to look for, and how to prevent and dress them at home for a bedridden or elderly patient in Kolkata.",
    keywords: ["bed sore care at home", "pressure ulcer prevention", "bed sore dressing Kolkata", "bedridden patient care at home"],
    published: "2026-12-16",
    readMinutes: 5,
    relatedService: "wound-care-at-home",
    sections: [
      {
        heading: "Why bed sores happen",
        body: [
          "A bed sore (pressure ulcer) forms when the same patch of skin is pressed against the bed or chair for too long and its blood supply is cut off. It is most common over the tailbone, hips, heels, shoulder blades and the back of the head.",
          "Elderly, bedridden and paralysed patients, people with diabetes and anyone who is very thin or not eating well are most at risk. Kolkata's humid weather and wet diapers make the skin softer and easier to break.",
        ],
      },
      {
        heading: "Early signs to check every day",
        body: ["Look at the pressure points once a day, ideally during the morning sponge bath:"],
        list: [
          "Red or dark patch that doesn't fade a few seconds after you press it",
          "Skin that feels warmer, harder or softer than the skin around it",
          "Blister, peeling or a shallow open wound",
          "Pain or burning when the patient is turned",
        ],
      },
      {
        heading: "How to prevent them",
        body: [],
        list: [
          "Turn the patient every two hours, day and night — left side, back, right side",
          "Use an air mattress (alternating pressure mattress) for anyone in bed most of the day",
          "Keep the skin clean and dry; change diapers promptly and use a barrier cream",
          "Keep heels off the bed with a soft pillow under the calves",
          "Give enough protein and water, as the doctor or dietician advises",
          "Never drag the patient up the bed — lift with a draw sheet",
        ],
      },
      {
        heading: "If a sore has already formed",
        body: [
          "Show it to the doctor early — a small sore heals in days, a deep one can take months. Do not apply home remedies, powders or ointments without advice.",
          "A trained nurse cleans and dresses the wound as prescribed, checks for infection, and keeps a record (often with photos) so the doctor can see whether it is healing. Call the doctor at once for fever, a bad smell, pus or blackened skin.",
        ],
      },
    ],
  },
  {
    slug: "home-care-after-stroke-kolkata",
    title: "Caring for a parent at home after a stroke: a guide for Kolkata families",
    description:
      "What to arrange when a parent comes home after a stroke — safety, feeding, Ryle's tube, physiotherapy, bed sore prevention and when to call the doctor.",
    keywords: ["care after stroke at home", "stroke patient care Kolkata", "paralysis patient care at home", "stroke physiotherapy at home Kolkata"],
    published: "2026-12-16",
    readMinutes: 6,
    relatedService: "physiotherapy-at-home",
    sections: [
      {
        heading: "The first weeks matter most",
        body: [
          "Most recovery after a stroke happens in the first three to six months, and a good routine at home makes a real difference. The aim is to keep the patient safe, well fed and moving as much as the doctor allows.",
        ],
      },
      {
        heading: "Make the home safe",
        body: [],
        list: [
          "A hospital bed with side rails if the patient can't turn or sit up alone",
          "An air mattress to prevent bed sores",
          "A clear path to the bathroom, a commode chair and grab support",
          "Someone with the patient at night for the first few weeks",
        ],
      },
      {
        heading: "Eating, swallowing and the Ryle's tube",
        body: [
          "Many stroke patients have trouble swallowing, which can make food go into the lungs. Follow the doctor's advice exactly — some patients come home on a Ryle's tube for feeding. Never give water or food by mouth unless the doctor has said it is safe.",
          "If the tube comes out, don't push it back yourself. A trained nurse can re-insert it at home, if the doctor agrees.",
        ],
      },
      {
        heading: "Physiotherapy at home",
        body: [
          "Regular physiotherapy helps the weak side regain strength and prevents stiff joints. Sessions at home — usually several times a week — save the patient from tiring trips, and the physiotherapist can teach the family simple exercises for the days in between.",
        ],
      },
      {
        heading: "When to call the doctor or go to hospital",
        body: [
          "Go to the hospital emergency immediately for new weakness, slurred speech, a drooping face, a severe headache, a fit or unconsciousness — these can be signs of another stroke. Call the doctor for fever, breathing trouble, fewer wet diapers or a new bed sore.",
        ],
      },
    ],
  },
  {
    slug: "home-nursing-charges-kolkata",
    title: "How home nursing and attendant charges are decided in Kolkata",
    description:
      "What decides the cost of a home nurse, aya or attendant in Kolkata — caregiver type, shift length, the patient's needs — and what to ask before you book.",
    keywords: ["home nurse charges Kolkata", "aya charges per day Kolkata", "home nursing cost Kolkata", "patient attendant charges"],
    published: "2026-12-16",
    readMinutes: 4,
    relatedService: "home-nursing-care",
    sections: [
      {
        heading: "Why there is no single price",
        body: [
          "Families often ask for one rate on the first call. In practice the charge depends on who is needed, for how long and how much care the patient needs. A clear answer comes once the agency understands the patient.",
        ],
      },
      {
        heading: "What decides the charge",
        body: [],
        list: [
          "Type of caregiver — a qualified nurse (GNM / B.Sc) costs more than a trained attendant (aya)",
          "Shift length — a single visit, a 12-hour day or night shift, or 24-hour live-in care",
          "The patient's condition — a bedridden, ICU-level or tube-fed patient needs more skill",
          "Procedures — injections, IV drips, Ryle's tube or catheter change, wound dressing",
          "Equipment on rent — oxygen concentrator, hospital bed, air mattress",
          "Night calls and urgent visits",
        ],
      },
      {
        heading: "Questions to ask before you book",
        body: [],
        list: [
          "What is the full rate for this shift, and is anything charged extra later?",
          "Is the caregiver a nurse or an attendant, and can I see their ID and training?",
          "What happens if the caregiver takes leave or doesn't suit us?",
          "How do I pay, and do I get a receipt?",
        ],
      },
      {
        heading: "How we do it",
        body: [
          "We tell you the full rate on the first call, before anyone is sent, based on what the patient needs. If a nurse visit plus an attendant is enough instead of round-the-clock nursing, we'll suggest that — it's usually the most practical and affordable choice.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
