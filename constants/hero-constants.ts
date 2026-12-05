import { type JourneyStop, type Stat } from "@/types/portfolio-types";

export const HERO_NAME = "Taher GUERBEJ";

export const HERO_ROLE = "Robotics & Mechatronics Engineering Student";

export const HERO_LOCATION = "Clermont-Ferrand, France";

export const HERO_TAGLINE =
  "Building intelligent robots that perceive, learn and interact with the physical world.";

/** Badge above the name. Update it once the internship is found. */
export const HERO_AVAILABILITY = "Open to a 6-month internship · March 2027";

export const FLIP_WORDS = [
  "Physical AI",
  "Robot Learning",
  "Robotic Perception",
  "Robotic Manipulation",
  "Safe Control",
];

/** Hand-written, taken from the CV. Update when facts change. */
export const STATS: Stat[] = [
  { value: "2", label: "Engineering schools (double degree)" },
  { value: "4 mo", label: "Research internship at TU Munich" },
  { value: "Cobots", label: "Hands-on work on UR3e and UR10 collaborative arms" },
  { value: "5/51", label: "Class rank at ENISO" },
  // Official SIGMA Clermont transcripts, semesters 7 and 8 (2025-2026).
  { value: "7/182", label: "Semester 7 rank at SIGMA Clermont" },
  { value: "8/175", label: "Semester 8 rank at SIGMA Clermont" },
  // ETS certificate, 2 July 2025: Listening 435, Reading 400.
  {
    value: "835",
    logo: "/logos/ets-toeic.png",
    label: "TOEIC Listening & Reading (out of 990): Listening 435, Reading 400",
    wide: true,
  },
];

export const JOURNEY: JourneyStop[] = [
  { city: "Sousse", country: "Tunisia", label: "ENISO · Mechatronics" },
  {
    city: "Clermont-Ferrand",
    country: "France",
    label: "SIGMA Clermont · Robotics",
  },
  { city: "Munich", country: "Germany", label: "MIRMI, TUM · Research" },
  {
    city: "Next stop?",
    country: "Open to opportunities",
    label: "Final-year robotics internship · March 2027",
    upcoming: true,
  },
];
