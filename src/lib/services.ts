export type IconName =
  | "nurse"
  | "attendant"
  | "elder"
  | "icu"
  | "physio"
  | "equipment"
  | "baby"
  | "lab";

export type Service = {
  slug: string;
  name: string;
  icon: IconName;
  short: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  includes: string[];
  goodFor: string[];
  faqs: { q: string; a: string }[];
  whatsappText: string;
};

export const services: Service[] = [
  {
    slug: "home-nursing-care",
    name: "Home Nursing Care",
    icon: "nurse",
    short:
      "GNM and B.Sc nurses for injections, IV drips, dressings, catheter and Ryle's tube care at home.",
    seoTitle: "Home Nursing Care in Mukundapur, Kolkata | 24×7 Nurse at Home",
    seoDescription:
      "Qualified nurses at home in Mukundapur and south-east Kolkata for injections, IV, wound dressing, catheter, Ryle's tube and post-surgery care. 8, 12 & 24-hour shifts. Call or WhatsApp.",
    intro: [
      "When the doctor says the patient can go home but still needs injections, dressings or an IV line, the days after discharge are the hardest. Our nurses take that load off the family — they follow the discharge sheet, keep the medicine chart and call the treating doctor when something doesn't look right.",
      "We send GNM / B.Sc nurses for single visits (a dressing or an injection) or for 8, 12 and 24-hour shifts. Most of our families are within a few kilometres of Mukundapur, so a nurse can usually reach the same day.",
    ],
    includes: [
      "Injections — IM, IV, subcutaneous (insulin, enoxaparin)",
      "IV fluids and drip monitoring",
      "Wound, bed-sore and surgical dressing",
      "Foley catheter insertion and care",
      "Ryle's tube feeding and care",
      "Tracheostomy and suction care",
      "BP, sugar, SpO₂ and temperature charting",
      "Post-operative and post-discharge care",
    ],
    goodFor: [
      "Patients just discharged from hospital",
      "Bedridden or stroke patients",
      "Cancer patients on home medication",
      "Families who can't manage injections themselves",
    ],
    faqs: [
      {
        q: "Can I book a nurse only for one injection or dressing?",
        a: "Yes. Single visits for an injection, dressing, catheter change or Ryle's tube change are available. Share the prescription on WhatsApp and we'll confirm a time.",
      },
      {
        q: "Are the nurses qualified?",
        a: "Our nurses hold GNM or B.Sc Nursing qualifications. You can ask to see the nurse's certificate and ID before the first visit.",
      },
      {
        q: "Can I get a night nurse in Kolkata at short notice?",
        a: "Usually, yes. For Mukundapur and nearby areas we can often place a nurse for a 12-hour night shift (8 pm – 8 am) the same evening. Call us as early in the day as you can.",
      },
      {
        q: "Will the nurse follow our doctor's instructions?",
        a: "Always. The nurse works only from your doctor's prescription and discharge summary, and keeps a written chart you can show the doctor at follow-up.",
      },
    ],
    whatsappText: "Hello Sebaghar, I need a nurse at home. Patient details:",
  },
  {
    slug: "patient-attendant",
    name: "Patient Attendant (Ayah)",
    icon: "attendant",
    short:
      "Trained male and female attendants for bathing, feeding, diaper change, turning and mobility support.",
    seoTitle: "Patient Attendant & Ayah Service in Mukundapur, Kolkata | Sebaghar",
    seoDescription:
      "Trained patient attendants and ayah service in Mukundapur, Ajoy Nagar, Kalikapur and nearby. Male & female caretakers for 12-hour and 24-hour live-in duty. Quick replacement.",
    intro: [
      "Not every patient needs a nurse round the clock — but almost every bedridden patient needs someone to bathe, feed, change and turn them on time. That is what our attendants are trained for. In Kolkata most families simply call this an aya (ayah) or a caretaker — and most call an aya centre the night they need one.",
      "You can choose a male or female attendant, day or night duty, or a 24-hour live-in attendant. If the person doesn't suit your family, tell us and we'll arrange a replacement.",
    ],
    includes: [
      "Sponge bath, oral care and grooming",
      "Diaper change and toileting help",
      "Feeding, including Ryle's tube feeds (as trained)",
      "Turning every two hours to prevent bed sores",
      "Help with walking, wheelchair and transfers",
      "Giving medicines on time as per chart",
      "Keeping the patient's room and linen clean",
    ],
    goodFor: [
      "Bedridden and paralysed patients",
      "Elderly parents living alone",
      "Patients recovering from fractures or surgery",
      "Dementia and Parkinson's care",
    ],
    faqs: [
      {
        q: "Can I get a female attendant for my mother?",
        a: "Yes. Tell us your preference when you call — male or female, Bengali or Hindi speaking — and we'll match accordingly.",
      },
      {
        q: "Are you an aya centre near Mukundapur?",
        a: "Yes. We work like a trained aya centre based in Dinesh Nagar, Mukundapur, sending male and female attendants (aya / ayah) across Ajoy Nagar, Kalikapur, Santoshpur, Garia, Jadavpur, Kasba and nearby — with an office you can actually visit and a phone that's answered at night.",
      },
      {
        q: "What if the attendant takes leave?",
        a: "We arrange a stand-in so the patient is never left without care. Leave is planned with you in advance.",
      },
    ],
    whatsappText: "Hello Sebaghar, I need a patient attendant. Details:",
  },
  {
    slug: "elderly-care",
    name: "Elderly Care at Home",
    icon: "elder",
    short:
      "Gentle day-to-day care and company for parents who want to stay in their own home.",
    seoTitle: "Elderly Care at Home in Kolkata (Mukundapur) | Senior Care Service",
    seoDescription:
      "Caring, patient elderly care at home in Mukundapur and south Kolkata — daily routine help, medicines, walks, company and regular health checks. 12-hour and 24-hour options.",
    intro: [
      "Many of the families who call us have children working in Bangalore, Pune or abroad, and parents who don't want to leave the house they've lived in for forty years. We understand that.",
      "Our caregivers help with the daily routine, keep an eye on medicines and BP, take them for a slow walk, and just as importantly, sit and talk. We send the family a short update on WhatsApp so you always know how the day went.",
    ],
    includes: [
      "Morning routine — bath, dressing, breakfast",
      "Medicine reminders and BP / sugar checks",
      "Walks, light exercise and fall prevention",
      "Accompanying to doctor visits and tests",
      "Meal help as per diet advice",
      "Company, conversation and engagement",
      "WhatsApp updates for family members",
    ],
    goodFor: [
      "Parents living alone in Kolkata",
      "Seniors with memory issues or dementia",
      "After a fall or hospital stay",
      "Families needing night-time supervision",
    ],
    faqs: [
      {
        q: "We live outside Kolkata. How will we know our parents are okay?",
        a: "The caregiver shares a daily update on WhatsApp — meals, medicines, BP readings and anything unusual. You can call our desk any time of the day or night.",
      },
      {
        q: "I live abroad. Can you look after my parents in Kolkata?",
        a: "Many of our families are NRIs or work in other cities. We arrange the caregiver, share daily updates on WhatsApp in your time zone, and you can call our desk at any hour of the day or night, India time.",
      },
      {
        q: "Can you help with doctor visits?",
        a: "Yes, our caregiver can accompany your parent to nearby hospitals and clinics and bring back the prescription and reports.",
      },
    ],
    whatsappText: "Hello Sebaghar, I'm looking for elderly care for my parent. Details:",
  },
  {
    slug: "icu-setup-at-home",
    name: "ICU Setup at Home",
    icon: "icu",
    short:
      "Hospital bed, oxygen, monitor, suction and ICU-trained nurses arranged at home, coordinated with your doctor.",
    seoTitle: "ICU Setup at Home in Kolkata | Home ICU near Mukundapur",
    seoDescription:
      "Complete home ICU setup in Kolkata — ICU bed, oxygen concentrator, multipara monitor, suction, BiPAP and ICU-trained nurses round the clock. Set up quickly after discharge.",
    intro: [
      "For long-term critical patients, an extended ICU stay is tiring and expensive for the whole family. When the treating doctor agrees the patient can be managed at home, we set up the room with the equipment they need and place ICU-experienced nurses in shifts.",
      "We coordinate with the hospital team before discharge so the equipment is installed and tested before the patient arrives home.",
    ],
    includes: [
      "Motorised ICU bed with air mattress",
      "Oxygen concentrator / cylinder with backup",
      "Multipara monitor and pulse oximeter",
      "Suction machine and nebuliser",
      "BiPAP / CPAP (on doctor's advice)",
      "ICU-trained nurses on 12 or 24-hour shifts",
      "Coordination with the treating doctor",
    ],
    goodFor: [
      "Long-term ventilated or tracheostomy patients",
      "Advanced cancer and palliative care",
      "Post-stroke critical recovery",
      "Families who want the patient home",
    ],
    faqs: [
      {
        q: "How fast can a home ICU be set up?",
        a: "Usually within a day of confirmation, depending on the equipment. Call us as soon as discharge is being discussed so we can plan.",
      },
      {
        q: "Do you take the treating doctor's approval?",
        a: "Yes. We set up home ICU only on the treating doctor's advice and follow their care plan.",
      },
    ],
    whatsappText: "Hello Sebaghar, we need an ICU setup at home. Details:",
  },
  {
    slug: "physiotherapy-at-home",
    name: "Physiotherapy at Home",
    icon: "physio",
    short:
      "Qualified physiotherapists for stroke rehab, knee and hip replacement recovery, back pain and mobility.",
    seoTitle: "Physiotherapy at Home in Mukundapur, Kolkata | Home Physio",
    seoDescription:
      "Home physiotherapy in Mukundapur, Kalikapur, Santoshpur and nearby — stroke rehab, knee & hip replacement recovery, back and neck pain, elderly mobility. Book a home visit.",
    intro: [
      "Recovery after a knee replacement or a stroke depends on doing the right exercises every day — and that is hard when getting to a clinic means stairs, traffic and a waiting room.",
      "Our physiotherapists come home, assess the patient, set clear goals and teach the family how to help between sessions.",
    ],
    includes: [
      "Stroke and paralysis rehabilitation",
      "Knee and hip replacement recovery",
      "Back, neck and shoulder pain",
      "Fracture and post-surgery rehab",
      "Balance training and fall prevention",
      "Chest physiotherapy",
    ],
    goodFor: [
      "Patients who can't travel to a clinic",
      "Post-operative orthopaedic patients",
      "Elderly with stiffness or poor balance",
      "Neurological conditions",
    ],
    faqs: [
      {
        q: "How long is one session?",
        a: "Usually 45 minutes to an hour. The physiotherapist will suggest how many sessions a week after the first assessment.",
      },
    ],
    whatsappText: "Hello Sebaghar, I'd like to book physiotherapy at home. Details:",
  },
  {
    slug: "medical-equipment-rental",
    name: "Medical Equipment on Rent",
    icon: "equipment",
    short:
      "Oxygen concentrators, hospital beds, wheelchairs, BiPAP and suction machines delivered and installed.",
    seoTitle: "Medical Equipment on Rent in Kolkata | Oxygen Concentrator, Hospital Bed",
    seoDescription:
      "Rent oxygen concentrators, hospital beds, air mattresses, wheelchairs, BiPAP, CPAP and suction machines in Mukundapur and south-east Kolkata. Delivery and installation included.",
    intro: [
      "Buying a hospital bed or oxygen concentrator for a few weeks of recovery rarely makes sense. We rent out clean, checked equipment, deliver it and show the family how to use it.",
      "Equipment can be rented on its own or together with a nurse or attendant.",
    ],
    includes: [
      "Oxygen concentrator (5L / 10L) and cylinders",
      "Manual and motorised hospital beds",
      "Air mattress for bed-sore prevention",
      "Wheelchair, walker and commode chair",
      "BiPAP, CPAP and suction machine",
      "Pulse oximeter, nebuliser, BP machine",
    ],
    goodFor: [
      "Short-term recovery at home",
      "COPD and breathing difficulty",
      "Bedridden patients",
      "Post-fracture mobility",
    ],
    faqs: [
      {
        q: "Can I get an oxygen concentrator on rent in Kolkata the same day?",
        a: "In most cases, yes, for Mukundapur and nearby areas — subject to stock. Tell us the flow your doctor has prescribed (for example 5 litres per minute) and we'll confirm availability on the call.",
      },
      {
        q: "Do you deliver and install?",
        a: "Yes, we deliver, install and demonstrate the equipment. Pickup is arranged when you no longer need it.",
      },
    ],
    whatsappText: "Hello Sebaghar, I want to rent medical equipment:",
  },
  {
    slug: "mother-and-baby-care",
    name: "Mother & Newborn Care",
    icon: "baby",
    short:
      "Experienced caregivers for the new mother and baby — feeding support, baby massage, bathing and night help.",
    seoTitle: "Newborn & Mother Care at Home in Kolkata | Japa / Baby Care",
    seoDescription:
      "Experienced mother and newborn caregivers in Mukundapur and south Kolkata — baby bath and massage, feeding support, mother's post-delivery care and night duty.",
    intro: [
      "The first weeks after delivery go by in a blur of feeds and very little sleep. An experienced caregiver gives the new mother time to rest and heal.",
      "Our caregivers help with baby's bath and massage, burping and settling, and with the mother's own recovery after a normal or C-section delivery.",
    ],
    includes: [
      "Newborn bath, oil massage and cord care",
      "Feeding support and burping",
      "Night duty so parents can sleep",
      "Mother's post-delivery care and hygiene",
      "Help with C-section recovery",
    ],
    goodFor: [
      "First-time parents",
      "Mothers recovering from C-section",
      "Twins",
      "Nuclear families without help at home",
    ],
    faqs: [
      {
        q: "From when can we book?",
        a: "You can book before the due date and the caregiver can start the day you come home from the hospital.",
      },
    ],
    whatsappText: "Hello Sebaghar, I'm looking for mother & baby care. Due date / details:",
  },
  {
    slug: "lab-tests-at-home",
    name: "Lab Tests & Sample Collection",
    icon: "lab",
    short:
      "Blood and urine samples collected at home by a trained phlebotomist and sent to a partner lab.",
    seoTitle: "Blood Test at Home in Mukundapur, Kolkata | Home Sample Collection",
    seoDescription:
      "Home sample collection for blood and urine tests in Mukundapur, Ajoy Nagar, Kalikapur and nearby areas. Trained phlebotomist, early-morning fasting slots, reports on WhatsApp.",
    intro: [
      "Taking an elderly or bedridden patient to a lab for a fasting blood test is a struggle. We send a trained phlebotomist home, usually in the early morning for fasting tests.",
      "Samples go to a partner lab and the reports are shared with you on WhatsApp and email.",
    ],
    includes: [
      "Routine blood tests — CBC, sugar, lipid, KFT, LFT, thyroid",
      "Urine and stool sample pickup",
      "Early-morning slots for fasting tests",
      "Reports shared on WhatsApp",
    ],
    goodFor: [
      "Bedridden and elderly patients",
      "Diabetes and thyroid monitoring",
      "Post-discharge follow-up tests",
    ],
    faqs: [
      {
        q: "How do I get the report?",
        a: "Reports are sent on WhatsApp and email as soon as the lab releases them, usually the same or next day for routine tests.",
      },
    ],
    whatsappText: "Hello Sebaghar, I need a home sample collection. Tests:",
  },
  {
    slug: "post-surgery-care-at-home",
    name: "Post-Surgery Care at Home",
    icon: "nurse",
    short:
      "Nursing, dressings, pain and mobility support for the first weeks after an operation or hospital discharge.",
    seoTitle: "Post-Operative Care at Home in Kolkata | After-Surgery Nursing, Mukundapur",
    seoDescription:
      "Post-operative care at home in Mukundapur and south-east Kolkata — surgical dressing, drain and catheter care, medicines, mobility help and physiotherapy after surgery. 24×7 support.",
    intro: [
      "The first two weeks after an operation decide how smoothly recovery goes. Wounds need clean dressings, medicines must be on time, and the patient needs help to get up and walk without falling.",
      "We plan post-operative care around your surgeon's discharge advice — a nurse for dressings and injections, an attendant for day-to-day help, and a physiotherapist when it's time to start moving. Families recovering after surgery at the hospitals along the EM Bypass often have us start on the day of discharge.",
    ],
    includes: [
      "Surgical wound dressing and suture/staple site care",
      "Drain, catheter and stoma care",
      "Pain-relief and antibiotic schedule as prescribed",
      "Help getting out of bed, walking and toileting",
      "Watching for fever, swelling or bleeding — and calling the surgeon",
      "Physiotherapy once the surgeon allows",
    ],
    goodFor: [
      "Knee and hip replacement",
      "Cardiac surgery and angioplasty",
      "Abdominal and cancer surgery",
      "Spine and fracture surgery",
    ],
    faqs: [
      {
        q: "Can care start on the day of discharge?",
        a: "Yes. Share the discharge summary on WhatsApp the day before or the morning of discharge and we'll plan the nurse or attendant to meet you at home.",
      },
      {
        q: "How long is post-operative care usually needed?",
        a: "Most families need one to three weeks, depending on the surgery. You can start with 12-hour shifts and reduce to visits as recovery improves.",
      },
    ],
    whatsappText: "Hello Sebaghar, we need care at home after surgery. Details:",
  },
  {
    slug: "palliative-care-at-home",
    name: "Palliative & Cancer Care at Home",
    icon: "icu",
    short:
      "Gentle nursing and comfort care at home for patients with cancer or serious long-term illness.",
    seoTitle: "Palliative Care & Cancer Patient Care at Home in Kolkata | Sebaghar",
    seoDescription:
      "Compassionate palliative and cancer patient care at home in Mukundapur and south-east Kolkata — pain-relief support, nursing, feeding and hygiene care, and help for the family. Day and night.",
    intro: [
      "When treatment shifts from cure to comfort, most families want their loved one at home — in their own bed, with their own people around them. Caring for someone very ill at home is hard, and it shouldn't fall on the family alone.",
      "Our nurses and attendants work with the patient's oncologist or palliative doctor to keep them comfortable: medicines on time, careful positioning, mouth and skin care, feeding help, and a calm presence through long nights.",
    ],
    includes: [
      "Medicines and pain-relief as prescribed by the doctor",
      "Ryle's tube feeding, catheter and stoma care",
      "Bed-sore prevention, turning and skin care",
      "Oxygen and suction support",
      "Night-time nursing so the family can rest",
      "Coordinating with the treating doctor",
    ],
    goodFor: [
      "Advanced cancer at home",
      "Patients returning home after chemotherapy",
      "Serious heart, lung or kidney illness",
      "End-of-life care at home",
    ],
    faqs: [
      {
        q: "Can your nurse give the medicines our oncologist prescribed?",
        a: "Our nurses give medicines strictly as prescribed and keep a written chart. Some pain medicines need specific doctor's instructions — we follow them exactly and contact the doctor if anything changes.",
      },
    ],
    whatsappText: "Hello Sebaghar, we need palliative / cancer patient care at home. Details:",
  },
  {
    slug: "dementia-care-at-home",
    name: "Dementia & Alzheimer's Care",
    icon: "elder",
    short:
      "Patient, trained caregivers for parents living with dementia, Alzheimer's or Parkinson's.",
    seoTitle: "Dementia & Alzheimer's Care at Home in Kolkata | Trained Caregivers",
    seoDescription:
      "Dementia, Alzheimer's and Parkinson's care at home in Mukundapur and south Kolkata — trained, patient caregivers for daily routine, safety, medicines and night supervision.",
    intro: [
      "A parent with dementia may forget meals, wander at night or become upset in the evenings. It needs patience more than anything — and a routine that stays the same every day.",
      "We place caregivers who are trained to stay calm, keep the routine steady and make the house safer. For families in Kolkata whose children work elsewhere, we also send a short daily update so nobody is left guessing.",
    ],
    includes: [
      "Fixed daily routine — meals, bath, medicines, rest",
      "Night supervision to prevent falls and wandering",
      "Gentle redirection when the patient is confused or anxious",
      "Help with eating, toileting and personal hygiene",
      "Simple activities, music and conversation",
      "Daily update to the family on WhatsApp",
    ],
    goodFor: [
      "Dementia and Alzheimer's disease",
      "Parkinson's disease",
      "Confusion after a stroke",
      "Parents who can't be left alone",
    ],
    faqs: [
      {
        q: "Can the same caregiver come every day?",
        a: "Yes — familiarity matters a lot in dementia care, so we try to keep the same caregiver for as long as possible and plan replacements in advance.",
      },
    ],
    whatsappText: "Hello Sebaghar, I need dementia care for my parent. Details:",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
