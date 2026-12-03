export const siteConfig = {
  name: "KNIGHTS",
  fullTitle: "KNIGHTS | SREC Motorsport Team",
  tagline: "ENGINEERING THE THRILL.",
  institution: "Sri Ramakrishna Engineering College",
  institutionShort: "SREC",
  location: "Coimbatore, Tamil Nadu, India",
  carNumber: "#05",
  description:
    "KNIGHTS is a student-led motorsport team from Sri Ramakrishna Engineering College, Coimbatore, focused on go-kart engineering, innovation, and competitive racing.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://knights-motorsport.vercel.app",
  socials: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
  },
};

export const navLinks = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "ACHIEVEMENTS", href: "#achievements" },
  { label: "ENGINEERING", href: "#engineering" },
  { label: "PARTNERS", href: "#partners" },
  { label: "CONTACT", href: "#contact" },
] as const;
