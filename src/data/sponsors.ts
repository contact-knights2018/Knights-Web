export interface Sponsor {
  id: string;
  name: string;
  category: string;
  logoPath: string;
}

export const sponsors: Sponsor[] = [
  {
    id: "ansys",
    name: "ANSYS",
    category: "Engineering Simulation Partner",
    logoPath: "/images/sponsors/ansys.svg",
  },
  {
    id: "solidworks",
    name: "SOLIDWORKS",
    category: "CAD & Design Partner",
    logoPath: "/images/sponsors/solidworks.svg",
  },
  {
    id: "bmc-air-filter",
    name: "BMC AIR FILTER",
    category: "Performance Partner",
    logoPath: "/images/sponsors/bmc.png",
  },
  {
    id: "morphine-motorsport",
    name: "MORPHINE MOTORSPORT",
    category: "Motorsport Partner",
    logoPath: "/images/sponsors/morphine.png",
  },
  {
    id: "apex-racing-kart",
    name: "APEX RACING KART",
    category: "Official Track Partner",
    logoPath: "/images/sponsors/apex.png",
  },
];

export const partnershipTiers: string[] = [
  "TITLE PARTNER",
  "PREMIUM PARTNER",
  "TECHNICAL PARTNER",
  "ASSOCIATE PARTNER",
];

export const sponsorshipBenefits: string[] = [
  "Brand visibility",
  "Engineering collaboration",
  "Industry engagement",
  "Talent interaction",
  "Digital exposure",
];
