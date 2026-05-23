/**
 * Fleet aircraft data — single source of truth.
 * Images sourced from Unsplash (free, no attribution required for dev).
 */
export const FLEET = [
  {
    id: "cessna-172",
    name: "Cessna 172 Skyhawk",
    role: "Primary Trainer",
    category: "Single Engine",
    image:
      "https://images.unsplash.com/photo-1474302770737-173ee21bab63?q=80&w=1200&auto=format&fit=crop",
    specs: {
      range:     "1,289 km",
      cruise:    "226 km/h",
      ceiling:   "14,000 ft",
      seats:     "4",
    },
    description:
      "The world's most-flown training aircraft. Our Skyhawks feature Garmin G1000 glass cockpits, giving student pilots an immediate familiarity with modern avionics.",
    tags: ["PPL", "CPL", "Night Rating"],
  },
  {
    id: "piper-pa44",
    name: "Piper Seminole PA-44",
    role: "Multi-Engine Trainer",
    category: "Twin Engine",
    image:
      "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1200&auto=format&fit=crop",
    specs: {
      range:     "1,520 km",
      cruise:    "310 km/h",
      ceiling:   "15,000 ft",
      seats:     "4",
    },
    description:
      "Designed exclusively for multi-engine training, the Seminole delivers the asymmetric thrust experience critical for advanced ratings and airline readiness.",
    tags: ["Multi-Engine Rating", "CPL", "ATPL"],
  },
  {
    id: "da42",
    name: "Diamond DA42 Twin Star",
    role: "Advanced Trainer",
    category: "Twin Engine",
    image:
      "https://images.unsplash.com/photo-1569629743817-70d8db6c323b?q=80&w=1200&auto=format&fit=crop",
    specs: {
      range:     "1,700 km",
      cruise:    "337 km/h",
      ceiling:   "18,000 ft",
      seats:     "4",
    },
    description:
      "A sophisticated glass-cockpit twin used for advanced IFR and instrument training. Its fuel efficiency and modern systems mirror today's commercial flightdecks.",
    tags: ["IR", "CPL", "ATPL"],
  },
  {
    id: "fns-sim",
    name: "ALSIM AL-200 Simulator",
    role: "Full Motion Simulator",
    category: "Simulator",
    image:
      "https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?q=80&w=1200&auto=format&fit=crop",
    specs: {
      range:     "Unlimited",
      cruise:    "All speeds",
      ceiling:   "FL450",
      seats:     "2 (crew)",
    },
    description:
      "FNPT II certified full-motion simulator for IFR, emergency procedures, and type familiarization. Practice approaches in any weather, any airport, at any hour.",
    tags: ["IR", "ATPL", "Type Rating Prep"],
  },
];
