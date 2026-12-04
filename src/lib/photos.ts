import type { StaticImageData } from "next/image";
import bedsideIcuCare from "@/assets/photos/bedside-icu-care.jpg";
import bloodSample from "@/assets/photos/blood-sample-collection.jpg";
import caregiverHand from "@/assets/photos/caregiver-holding-patient-hand.jpg";
import doctorElderly from "@/assets/photos/doctor-checking-elderly-patient.jpg";
import elderlyCouple from "@/assets/photos/elderly-couple-holding-hands.jpg";
import elderlyNewspaper from "@/assets/photos/elderly-woman-reading-newspaper.jpg";
import grandfather from "@/assets/photos/grandfather-at-home.jpg";
import elderlyWomanNamaste from "@/assets/photos/hero-elderly-woman-namaste.jpg";
import motherBabyWindow from "@/assets/photos/mother-and-baby-by-window.jpg";
import motherHoldingBaby from "@/assets/photos/mother-holding-baby.jpg";
import physioKnee from "@/assets/photos/physiotherapy-knee-exercise.jpg";
import pulseOximeter from "@/assets/photos/pulse-oximeter-check.jpg";
import family from "@/assets/photos/three-generation-family.jpg";

/**
 * Stock photos (Unsplash / Pexels licence — see CREDITS.md). They illustrate the kind of
 * care we give; they are not photos of our own patients or staff, so captions never claim that.
 * Replace with the client's own photos whenever they're available — real photos always win.
 */
export type Photo = { src: StaticImageData; alt: string; position?: string };

export const photos = {
  elderlyWomanNamaste: { src: elderlyWomanNamaste, alt: "Smiling elderly Indian woman greeting with folded hands", position: "50% 35%" },
  grandfather: { src: grandfather, alt: "Elderly man sitting at home beside an old radio", position: "62% 50%" },
  motherHoldingBaby: { src: motherHoldingBaby, alt: "Young Indian mother holding her baby at home", position: "50% 35%" },
  doctorElderly: { src: doctorElderly, alt: "Healthcare worker checking an elderly man's heartbeat with a stethoscope", position: "55% 40%" },
  elderlyNewspaper: { src: elderlyNewspaper, alt: "Elderly woman in a sari reading the morning newspaper", position: "40% 40%" },
  elderlyCouple: { src: elderlyCouple, alt: "Elderly couple holding hands, the wife in a sari", position: "50% 55%" },
  caregiverHand: { src: caregiverHand, alt: "Caregiver holding the hand of a bedridden patient", position: "50% 50%" },
  bedsideIcuCare: { src: bedsideIcuCare, alt: "Caregiver holding a patient's hand beside a hospital-style bed", position: "50% 45%" },
  physioKnee: { src: physioKnee, alt: "Physiotherapist working on a patient's knee and leg", position: "50% 50%" },
  pulseOximeter: { src: pulseOximeter, alt: "Checking oxygen level with a pulse oximeter on an elderly person's finger", position: "50% 50%" },
  motherBabyWindow: { src: motherBabyWindow, alt: "Mother holding her baby beside a window", position: "40% 45%" },
  bloodSample: { src: bloodSample, alt: "Phlebotomist collecting a blood sample from a patient's arm", position: "50% 50%" },
  family: { src: family, alt: "Grandparents sitting with their grandchild and family outdoors", position: "50% 45%" },
} satisfies Record<string, Photo>;

export const servicePhoto: Record<string, Photo> = {
  "home-nursing-care": photos.doctorElderly,
  "patient-attendant": photos.caregiverHand,
  "elderly-care": photos.elderlyNewspaper,
  "icu-setup-at-home": photos.bedsideIcuCare,
  "physiotherapy-at-home": photos.physioKnee,
  "medical-equipment-rental": photos.pulseOximeter,
  "mother-and-baby-care": photos.motherBabyWindow,
  "lab-tests-at-home": photos.bloodSample,
  "post-surgery-care-at-home": photos.bedsideIcuCare,
  "palliative-care-at-home": photos.elderlyCouple,
  "dementia-care-at-home": photos.grandfather,
  "emergency-nurse-visit": photos.pulseOximeter,
  "wound-care-at-home": photos.caregiverHand,
  "iv-cannulation-at-home": photos.bedsideIcuCare,
  "ryles-tube-insertion-at-home": photos.doctorElderly,
  "colostomy-care-at-home": photos.elderlyCouple,
};

/**
 * Full-screen home banner. Wide photos with the people on the right half, so the text on the
 * left stays readable. `mobilePosition` keeps the subject in frame on tall phone screens.
 */
export type HeroSlide = {
  photo: Photo;
  mobilePosition: string;
  flip?: boolean;
  tag: string;
  title: [string, string];
  text: string;
};

export const heroSlides: HeroSlide[] = [
  {
    photo: { ...photos.doctorElderly, position: "70% 35%" },
    mobilePosition: "62% 30%",
    tag: "Nursing at home",
    title: ["Hospital-level care,", "in the comfort of home."],
    text: "Injections, IV drips, dressings and post-discharge care by qualified nurses — arranged the same day across Mukundapur and nearby.",
  },
  {
    photo: { ...photos.grandfather, position: "75% 45%" },
    mobilePosition: "72% 40%",
    tag: "24-hour attendants",
    title: ["Someone by their side,", "day and night."],
    text: "Trained attendants for bathing, feeding, turning and company — for 12-hour shifts or round-the-clock live-in care.",
  },
  {
    photo: { ...photos.elderlyNewspaper, position: "60% 40%" },
    mobilePosition: "48% 40%",
    tag: "Elderly care",
    title: ["Their home, their routine.", "Our care."],
    text: "For parents who want to stay in the house they love — with medicines on time, a walk every evening and updates for you on WhatsApp.",
  },
  {
    photo: { ...photos.motherBabyWindow, position: "30% 45%" },
    mobilePosition: "28% 45%",
    flip: true,
    tag: "Mother & newborn care",
    title: ["New mother?", "Rest. We'll take the night."],
    text: "Experienced caregivers for baby's bath, massage and feeds, and for the mother's recovery after a normal or C-section delivery.",
  },
  {
    photo: { ...photos.family, position: "55% 40%" },
    mobilePosition: "50% 40%",
    tag: "Care that keeps families together",
    title: ["Because the best place", "to recover is home."],
    text: "Nurses, attendants, physiotherapy, ICU setups and equipment on rent — one phone call, any hour.",
  },
];
