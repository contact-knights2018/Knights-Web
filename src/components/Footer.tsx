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

          {/* Follow Us — Instagram Only */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white">
              FOLLOW US
            </p>
            <div className="mt-4">
              <a
                href={siteConfig.instagramPartnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-[#111111] px-4 py-2.5 text-sm text-white transition-all duration-200 hover:border-[#FF6B00] hover:text-[#FF6B00]"
              >
                <InstagramIcon className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
                <span>{siteConfig.instagramHandle}</span>
              </a>
            </div>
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
