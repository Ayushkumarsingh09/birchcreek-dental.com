import { IMAGES } from "./images";

export const trustCards = [
  {
    title: "Cache Valley Local",
    description:
      "Born and raised right here. Dr. Rounds returned home to serve the community he loves.",
    icon: "mountain" as const,
  },
  {
    title: "Family Focused",
    description:
      "From toddlers to grandparents — we care for every generation under one roof.",
    icon: "users" as const,
  },
  {
    title: "Comfortable Care",
    description:
      "A calming atmosphere and gentle approach that puts even anxious patients at ease.",
    icon: "heart" as const,
  },
  {
    title: "Modern Dentistry",
    description:
      "Advanced training, implants, and comprehensive care — without the corporate feel.",
    icon: "sparkles" as const,
  },
  {
    title: "Membership Savings",
    description:
      "Affordable in-house membership with no insurance hassles or waiting periods.",
    icon: "shield" as const,
  },
  {
    title: "Honest Recommendations",
    description:
      "We recommend only what you need. Your trust matters more than any procedure.",
    icon: "check" as const,
  },
];

export const lifeStages = [
  {
    stage: "Children",
    title: "Gentle First Visits",
    description:
      "Building positive dental habits early with patience, fun, and fluoride treatments.",
    image: IMAGES.lifeStages.children,
  },
  {
    stage: "Teens",
    title: "Confident Smiles",
    description:
      "Clear aligners, wisdom teeth evaluation, and preventive care for growing smiles.",
    image: IMAGES.lifeStages.teens,
  },
  {
    stage: "Adults",
    title: "Complete Care",
    description:
      "Crowns, implants, cosmetic dentistry, and everything your busy life needs.",
    image: IMAGES.lifeStages.adults,
  },
  {
    stage: "Seniors",
    title: "Lasting Health",
    description:
      "Restorations, dentures, and gentle maintenance for a lifetime of oral health.",
    image: IMAGES.lifeStages.seniors,
  },
];

export const services = [
  {
    outcome: "Healthy Smiles",
    title: "Preventive Care",
    description:
      "Cleanings, exams, and fluoride to keep your family's smiles strong year-round.",
    image: IMAGES.services.preventive,
  },
  {
    outcome: "Smile Confidence",
    title: "Cosmetic Dentistry",
    description:
      "Veneers and clear aligners designed to help you love the smile you see every day.",
    image: IMAGES.services.cosmetic,
  },
  {
    outcome: "Stronger Smiles",
    title: "Crowns & Restorations",
    description:
      "Crowns, bridges, and fillings that restore function and protect your natural teeth.",
    image: IMAGES.services.restoration,
  },
  {
    outcome: "Permanent Solutions",
    title: "Dental Implants",
    description:
      "A lasting replacement for missing teeth — durable, natural, and built to last decades.",
    image: IMAGES.services.implants,
  },
  {
    outcome: "Emergency Relief",
    title: "Urgent Care",
    description:
      "Same-day emergency exams when you need relief most. We're here when it matters.",
    image: IMAGES.services.fillings,
  },
  {
    outcome: "Lifetime Oral Health",
    title: "Family Dentistry",
    description:
      "Comprehensive care for every age — one trusted dental home for your whole family.",
    image: IMAGES.services.aligners,
  },
];

export const comfortFeatures = [
  {
    title: "Relaxing Visits",
    description: "A warm, welcoming office designed to feel nothing like a clinic.",
  },
  {
    title: "Gentle Treatment",
    description: "Nitrous oxide and oral sedation options for a fear-free experience.",
  },
  {
    title: "Personalized Attention",
    description: "You're never a number. Dr. Rounds knows his patients by name.",
  },
  {
    title: "Fear-Free Experiences",
    description: "A calming personality and patient-first approach at every visit.",
  },
];

export const patientJourney = [
  {
    step: 1,
    title: "Book Appointment",
    description: "Call or schedule online. We'll welcome you like family from day one.",
  },
  {
    step: 2,
    title: "Meet Dr. Rounds",
    description: "Get to know your dentist — a Cache Valley native who truly cares.",
  },
  {
    step: 3,
    title: "Comprehensive Evaluation",
    description: "A thorough exam to understand your unique oral health needs.",
  },
  {
    step: 4,
    title: "Personalized Treatment Plan",
    description: "Honest recommendations tailored to your goals and budget.",
  },
  {
    step: 5,
    title: "Healthy Smile For Life",
    description: "Ongoing care and long-term relationships that last generations.",
  },
];

export const testimonials = [
  {
    quote:
      "Dr. Rounds made my entire family feel at home from the very first visit. His calm, gentle approach turned what used to be a stressful experience into something we actually look forward to.",
    author: "Sarah M.",
    detail: "Smithfield Family of 4",
    highlight: "Trust & Comfort",
  },
  {
    quote:
      "After years of avoiding the dentist, I finally found someone I trust. No pressure, no upselling — just honest care and a team that genuinely listens.",
    author: "James T.",
    detail: "Cache Valley Resident",
    highlight: "Honest Care",
  },
  {
    quote:
      "The membership plan saved us hundreds compared to insurance. Two kids, two adults — cleanings, exams, and peace of mind all included.",
    author: "The Peterson Family",
    detail: "Membership Members",
    highlight: "Affordable Care",
  },
  {
    quote:
      "Dr. Rounds removed my wisdom teeth with such care. I was nervous, but he explained everything and made sure I was comfortable the entire time.",
    author: "Emily R.",
    detail: "Wisdom Teeth Patient",
    highlight: "Gentle Treatment",
  },
];

export const membershipBenefits = [
  "2 Regular Cleanings per year",
  "2 Fluoride Treatments per year",
  "2 Exams per year",
  "1 Emergency Exam per year",
  "Annual X-rays included",
  "15% discount on all additional treatments",
  "No yearly maximums or claim forms",
  "No waiting periods — immediate eligibility",
];

export const membershipPricing = {
  debit: { first: 25, additional: 20 },
  credit: { first: 27, additional: 22 },
  periodontal: 10,
};

export const differencePoints = [
  {
    title: "Returned Home to Serve",
    description:
      "After advanced residency training and years practicing in Arkansas, Dr. Rounds chose to come back to Cache Valley — the place he calls home.",
  },
  {
    title: "Family-First Philosophy",
    description:
      "Two active kids, a love of the outdoors, and deep family values shape how we treat every patient who walks through our door.",
  },
  {
    title: "Long-Term Relationships",
    description:
      "We don't rush you in and out. We build trust over years — caring for your children, your parents, and everyone in between.",
  },
  {
    title: "Comfortable Experiences",
    description:
      "From sedation options to a calming chairside manner, every detail is designed to make you feel at ease.",
  },
  {
    title: "Honest Care",
    description:
      "Carrying on the legacy of Dr. Bruce Godderidge, we recommend only what you truly need — nothing more.",
  },
];

export const communityHighlights = [
  "Proudly serving Smithfield and all of Cache Valley",
  "Supporting local families for generations of healthy smiles",
  "Outdoor enthusiasts who love hiking, biking, and pickleball",
  "A hometown practice with deep community roots",
];

export const officeGallery = [
  { src: IMAGES.office[0], alt: "Birch Creek Dental welcoming reception area" },
  { src: IMAGES.office[1], alt: "Modern treatment room at Birch Creek Dental" },
  { src: IMAGES.office[2], alt: "Comfortable patient care environment" },
  { src: IMAGES.office[3], alt: "Birch Creek Dental office in Smithfield" },
];
