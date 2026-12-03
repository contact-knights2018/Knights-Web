import type { SVGProps } from "react";
import Image from "next/image";
import { navLinks, siteConfig } from "@/data/site";

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function YouTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

const socialItems = [
  {
    key: "instagram",
    label: "Instagram",
    url: siteConfig.socials.instagram,
    icon: InstagramIcon,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    url: siteConfig.socials.linkedin,
    icon: LinkedInIcon,
  },
  {
    key: "youtube",
    label: "YouTube",
    url: siteConfig.socials.youtube,
    icon: YouTubeIcon,
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080808] pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="relative h-12 w-13 shrink-0">
                <Image
                  src="/images/knights-logo.png"
                  alt="KNIGHTS Crest Logo"
                  fill
                  sizes="52px"
                  className="object-contain"
                />
              </div>
              <span className="font-display text-3xl tracking-[0.14em] text-white">
                {siteConfig.name}
              </span>
            </div>
            <p className="mt-4 font-display text-2xl tracking-wider text-[#FF6B00]">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#A1A1A1]">
              SREC | COIMBATORE | INDIA
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
              NAVIGATION
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A1A1A1] transition-colors duration-200 hover:text-[#FF6B00]"
                  >
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links (Configurable via environment variables) */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
              FOLLOW US
            </p>
            <ul className="mt-4 space-y-3">
              {socialItems.map((social) => {
                const Icon = social.icon;
                if (social.url) {
                  return (
                    <li key={social.key}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 text-sm text-[#A1A1A1] transition-colors duration-200 hover:text-[#FF6B00]"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{social.label}</span>
                      </a>
                    </li>
                  );
                }
                return (
                  <li key={social.key}>
                    <span
                      title="Configure via environment variable"
                      className="inline-flex items-center gap-2.5 text-sm text-zinc-500"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{social.label}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs uppercase tracking-[0.18em] text-[#A1A1A1] sm:flex-row sm:items-center">
          <p>© 2026 KNIGHTS TEAM. ALL RIGHTS RESERVED.</p>
          <p className="text-white/60">CAR #05 — SREC</p>
        </div>
      </div>
    </footer>
  );
}
