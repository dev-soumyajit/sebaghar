export type Area = {
  slug: string;
  name: string;
  /** one honest, specific paragraph per area — no copy-paste doorway pages */
  blurb: string;
  nearby: string[];
  hospitals: string[];
};

export const areas: Area[] = [
  {
    slug: "mukundapur",
    name: "Mukundapur",
    blurb:
      "Mukundapur is home for us — our office is in Dinesh Nagar, a few lanes from the hospital stretch on the EM Bypass. Many of the patients we look after have just come home from one of the big hospitals here, so our nurses are used to picking up straight from a discharge summary and the follow-up plan the doctors have written.",
    nearby: ["Dinesh Nagar", "Purbachal", "Mukundapur Market", "Nitai Nagar"],
    hospitals: [
      "Rabindranath Tagore International Institute of Cardiac Sciences (RTIICS)",
      "Manipal Hospitals Mukundapur (formerly AMRI)",
      "Medica Superspecialty Hospital",
    ],
  },
  {
    slug: "ajoy-nagar",
    name: "Ajoy Nagar",
    blurb:
      "Ajoy Nagar sits right next to Mukundapur along the Bypass, so it is one of the quickest areas for us to reach — useful when a family needs a nurse for an injection the same evening or an attendant to start the next morning.",
    nearby: ["Ajoy Nagar crossing", "Purbalok", "Santoshpur Avenue"],
    hospitals: ["RTIICS", "Manipal Hospitals Mukundapur", "Medica Superspecialty Hospital"],
  },
  {
    slug: "kalikapur",
    name: "Kalikapur",
    blurb:
      "In Kalikapur and the housing complexes off the Bypass, we mostly look after elderly residents whose children live outside Kolkata. Caregivers here often handle the full day — medicines, meals, a walk in the complex and a WhatsApp update to the family in the evening.",
    nearby: ["Kalikapur crossing", "Haltu", "Purba Diganta"],
    hospitals: ["Peerless Hospital", "RTIICS", "Medica Superspecialty Hospital"],
  },
  {
    slug: "santoshpur",
    name: "Santoshpur",
    blurb:
      "Santoshpur's older houses often mean narrow staircases and first-floor bedrooms — we plan for that when delivering hospital beds and oxygen concentrators, and our physiotherapists build stair practice into recovery plans.",
    nearby: ["Santoshpur Lake", "Santoshpur Station Road", "Jadavpur side"],
    hospitals: ["RTIICS", "Manipal Hospitals Mukundapur"],
  },
  {
    slug: "nayabad",
    name: "Nayabad",
    blurb:
      "Nayabad and the new apartment blocks around it have many young families, so along with patient care we're often called for newborn and mother care, and for blood tests at home in the early morning.",
    nearby: ["Nayabad crossing", "Mukundapur-Nayabad Road", "Pancha Sayar"],
    hospitals: ["Medica Superspecialty Hospital", "Peerless Hospital"],
  },
  {
    slug: "pancha-sayar",
    name: "Pancha Sayar",
    blurb:
      "Pancha Sayar is a short ride from our office. Families here call us for post-surgery nursing and physiotherapy at home, especially after orthopaedic and cardiac procedures.",
    nearby: ["Chak Garia", "Pancha Sayar Road", "Garia Main Road"],
    hospitals: ["Peerless Hospital", "Medica Superspecialty Hospital"],
  },
  {
    slug: "survey-park",
    name: "Survey Park",
    blurb:
      "In Survey Park we look after a number of long-term bedridden patients with 24-hour live-in attendants, with a nurse visiting for dressings, catheter changes and Ryle's tube care as needed.",
    nearby: ["Survey Park Road", "Santoshpur", "Purbachal"],
    hospitals: ["RTIICS", "Manipal Hospitals Mukundapur"],
  },
  {
    slug: "patuli",
    name: "Patuli",
    blurb:
      "Across Patuli and Baishnabghata Patuli Township we provide elderly care, nursing visits and equipment on rent — hospital beds and air mattresses delivered and set up the same day where stock allows.",
    nearby: ["Baishnabghata Patuli", "Patuli Lake", "Garia"],
    hospitals: ["Peerless Hospital", "Medica Superspecialty Hospital"],
  },
  {
    slug: "garia",
    name: "Garia",
    blurb:
      "We cover Garia and its surrounding neighbourhoods for nursing, attendants and physiotherapy at home. For longer shifts we try to place caregivers who live nearby, so commute never becomes a reason for a missed day.",
    nearby: ["Garia Station", "Kamalgazi", "Narendrapur side"],
    hospitals: ["Peerless Hospital"],
  },
  {
    slug: "kasba",
    name: "Kasba",
    blurb:
      "From Kasba and the Ruby crossing side, families often reach us after a hospital stay on the Bypass. We arrange home nursing, ICU setups and equipment so the move from hospital to home is smooth.",
    nearby: ["Ruby crossing", "Kasba New Market", "Rajdanga"],
    hospitals: ["Ruby General Hospital", "RTIICS"],
  },
  {
    slug: "anandapur",
    name: "Anandapur",
    blurb:
      "Anandapur sits just north of Mukundapur on the EM Bypass, so it's one of the quickest places for us to reach. Families here often call us after a stay at one of the Bypass hospitals for a nurse at home, an oxygen concentrator on rent or a night attendant.",
    nearby: ["Anandapur Main Road", "Madurdaha", "Kasba side"],
    hospitals: ["Fortis Hospital Anandapur", "Ruby General Hospital", "RTIICS"],
  },
  {
    slug: "jadavpur",
    name: "Jadavpur",
    blurb:
      "Across Jadavpur, from the 8B bus stand side to the quieter lanes behind the station, we look after many elderly parents living on their own. Our caregivers handle the daily routine, medicines and doctor visits, and families get an update on WhatsApp.",
    nearby: ["8B Bus Stand", "Jadavpur Station Road", "Bijoygarh", "Sulekha"],
    hospitals: ["KPC Medical College & Hospital", "RTIICS"],
  },
  {
    slug: "baghajatin",
    name: "Baghajatin",
    blurb:
      "Baghajatin's busy neighbourhood is a short ride from our Mukundapur office. We send nurses for injections and dressings, trained aya / attendants for bedridden patients, and physiotherapists for stroke and knee-replacement recovery at home.",
    nearby: ["Baghajatin Station", "Baghajatin Rail Gate", "Patuli side"],
    hospitals: ["KPC Medical College & Hospital", "Peerless Hospital"],
  },
  {
    slug: "haltu",
    name: "Haltu",
    blurb:
      "In Haltu and Purba Haltu, between Kasba and Jadavpur, families call us for 12-hour and 24-hour patient care, hospital beds and air mattresses on rent, and early-morning blood tests at home for elderly parents.",
    nearby: ["Purba Haltu", "Garfa", "Kalikapur side"],
    hospitals: ["Ruby General Hospital", "Peerless Hospital"],
  },
];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}
