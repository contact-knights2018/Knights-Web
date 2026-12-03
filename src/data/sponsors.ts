export interface Sponsor {
  id: string;
  name: string;
  category: string;
  shortLabel?: string;
  logoPath?: string;
}

export const sponsors: Sponsor[] = [
  {
    id: "ansys",
    name: "ANSYS",
    category: "Engineering Simulation Partner",
  },
  {
    id: "solidworks",
    name: "SOLIDWORKS",
    category: "CAD & Design Partner",
  },
  {
    id: "bmc-air-filter",
    name: "BMC AIR FILTER",
    category: "Performance Partner",
  },
  {
    id: "morphine-motorsport",
    name: "MORPHINE MOTORSPORT",
    category: "Motorsport Partner",
  },
  {
    id: "apex-racing-kart",
    name: "APEX RACING KART",
    category: "Official Track Partner",
  },
];

export interface SponsorshipTier {
  id: string;
  tier: string;
  code: string;
  summary: string;
  benefits: string[];
  featured?: boolean;
}

export const sponsorshipBenefits: string[] = [
  "Brand visibility",
  "Engineering collaboration",
  "Industry engagement",
  "Talent interaction",
  "Digital exposure",
];

export const sponsorshipTiers: SponsorshipTier[] = [
  {
    id: "title-partner",
    tier: "TITLE PARTNER",
    code: "TIER 01",
    summary:
      "Primary identity alignment across the KNIGHTS #05 race machine, team paddock presence, and competition campaigns.",
    benefits: [
      "Brand visibility",
      "Engineering collaboration",
      "Industry engagement",
      "Talent interaction",
      "Digital exposure",
    ],
    featured: true,
  },
  {
    id: "premium-partner",
    tier: "PREMIUM PARTNER",
    code: "TIER 02",
    summary:
      "High-impact livery placement and collaborative engagement with our student engineering and track operations teams.",
    benefits: [
      "Brand visibility",
      "Industry engagement",
      "Talent interaction",
      "Digital exposure",
    ],
  },
  {
    id: "technical-partner",
    tier: "TECHNICAL PARTNER",
    code: "TIER 03",
    summary:
      "Direct hardware, software, fabrication, or testing support integrated into our chassis, CAE, and powertrain workflows.",
    benefits: [
      "Engineering collaboration",
      "Brand visibility",
      "Talent interaction",
      "Digital exposure",
    ],
  },
  {
    id: "associate-partner",
    tier: "ASSOCIATE PARTNER",
    code: "TIER 04",
    summary:
      "Targeted support enabling component sourcing, track testing, and competitive readiness throughout the racing season.",
    benefits: [
      "Brand visibility",
      "Industry engagement",
      "Digital exposure",
    ],
  },
];
