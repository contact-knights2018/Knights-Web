export interface Achievement {
  id: string;
  event: string;
  rank: "AIR 1" | "AIR 2";
  subtitle?: string;
}

export const achievements: Achievement[] = [
  {
    id: "f9",
    event: "Formula 9 (F9)",
    rank: "AIR 1",
  },
  {
    id: "gkdc-s13",
    event: "GKDC Season 13",
    rank: "AIR 2",
    subtitle: "Overall Runner-Up",
  },
  {
    id: "bfkct-s3",
    event: "BFKCT Season 3",
    rank: "AIR 1",
  },
  {
    id: "fkdc-s4",
    event: "FKDC Season 4",
    rank: "AIR 1",
  },
  {
    id: "skdc-s4",
    event: "SKDC Season 4",
    rank: "AIR 2",
  },
  {
    id: "project-a-s2",
    event: "Project A Season 2",
    rank: "AIR 1",
  },
  {
    id: "ideav-kart",
    event: "IDEAV Kart",
    rank: "AIR 1",
  },
  {
    id: "dkdc-s1",
    event: "DKDC Season 1",
    rank: "AIR 1",
  },
];
