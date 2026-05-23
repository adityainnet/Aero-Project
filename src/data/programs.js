import {
  PlaneTakeoff,
  GraduationCap,
  Radio,
  Wind,
  Compass,
  ShieldCheck,
} from "lucide-react";

/**
 * Aviation programs data — single source of truth.
 * Cards are built from this array; no hardcoding in JSX.
 */
export const PROGRAMS = [
  {
    id: "ppl",
    icon: PlaneTakeoff,
    badge: "Foundation",
    title: "Private Pilot License",
    short: "PPL",
    description:
      "Begin your aviation journey with the internationally recognized PPL certification. Master VFR flight, navigation, and airmanship with hands-on training in our modern fleet.",
    duration: "4–6 months",
    hours: "45 flight hours",
    highlights: ["Solo cross-country flights", "VFR navigation", "Night flying"],
  },
  {
    id: "cpl",
    icon: GraduationCap,
    badge: "Professional",
    title: "Commercial Pilot License",
    short: "CPL",
    description:
      "Elevate your skills to a professional standard. The CPL program builds advanced aeronautical decision-making, multi-engine proficiency, and airline-readiness.",
    duration: "12–18 months",
    hours: "200 flight hours",
    highlights: ["Multi-engine rating", "Advanced maneuvers", "CRM training"],
  },
  {
    id: "ir",
    icon: Radio,
    badge: "Advanced",
    title: "Instrument Rating",
    short: "IR",
    description:
      "Conquer instrument flight conditions. Our IR program trains you to operate with precision in low-visibility environments using cutting-edge glass-cockpit simulators.",
    duration: "3–4 months",
    hours: "50 instrument hours",
    highlights: ["Full-motion simulators", "IFR procedures", "Approach categories"],
  },
  {
    id: "me",
    icon: Wind,
    badge: "Rating",
    title: "Multi-Engine Rating",
    short: "MER",
    description:
      "Command twin-engine aircraft with confidence. Learn asymmetric thrust management, engine-failure procedures, and complex system operations.",
    duration: "2–3 months",
    hours: "25 flight hours",
    highlights: ["Engine-out procedures", "Asymmetric handling", "Performance planning"],
  },
  {
    id: "atpl",
    icon: Compass,
    badge: "Elite",
    title: "Airline Transport Pilot",
    short: "ATPL",
    description:
      "The pinnacle of professional aviation credentials. The ATPL is your gateway to the left seat of commercial airliners with major carriers worldwide.",
    duration: "24–36 months",
    hours: "1500 flight hours",
    highlights: ["Airline partnership pathways", "Line training", "Type rating prep"],
  },
  {
    id: "safety",
    icon: ShieldCheck,
    badge: "Specialist",
    title: "Aviation Safety Officer",
    short: "ASO",
    description:
      "Step into aviation safety management. This specialist course covers SMS, accident investigation, ICAO standards, and risk analysis for aviation operations.",
    duration: "3 months",
    hours: "Ground school only",
    highlights: ["SMS implementation", "ICAO compliance", "Risk frameworks"],
  },
];
