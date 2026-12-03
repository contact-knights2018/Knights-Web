export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  initials: string;
  photoPath?: string;
  isPlaceholder?: boolean;
}

/**
 * Replace placeholder entries with verified team member details and
 * photos placed under `/public/images/team/`.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "slot-01",
    name: "Team Member — Slot 01",
    role: "Team Captain",
    department: "Department of Mechanical Engineering",
    initials: "01",
    isPlaceholder: true,
  },
  {
    id: "slot-02",
    name: "Team Member — Slot 02",
    role: "Vice Captain & Vehicle Dynamics",
    department: "Department of Mechanical Engineering",
    initials: "02",
    isPlaceholder: true,
  },
  {
    id: "slot-03",
    name: "Team Member — Slot 03",
    role: "Chassis & CAE Lead",
    department: "Department of Mechanical Engineering",
    initials: "03",
    isPlaceholder: true,
  },
  {
    id: "slot-04",
    name: "Team Member — Slot 04",
    role: "Powertrain & Fabrication Lead",
    department: "Department of Mechanical Engineering",
    initials: "04",
    isPlaceholder: true,
  },
];
