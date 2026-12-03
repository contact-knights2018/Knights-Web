"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-white/10 bg-[#080808]/95 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <div className="relative h-12 w-13 shrink-0 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/knights-logo.png"
              alt="KNIGHTS Crest Logo"
              fill
              priority
              sizes="52px"
              className="object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-[0.14em] text-white transition-colors group-hover:text-[#FF8C32] sm:text-3xl">
              {siteConfig.name}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A1A1A1]">
              SREC | COIMBATORE
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative rounded-full px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#A1A1A1] transition-all duration-200 hover:bg-white/5 hover:text-white after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-[#FF6B00] after:transition-all after:duration-200 hover:after:w-3/4"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={siteConfig.instagramPartnerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 rounded-full bg-[#FF6B00] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#080808] shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF8C32] hover:shadow-[0_0_32px_rgba(255,107,0,0.55)] sm:inline-flex"
          >
            BECOME A SPONSOR
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#111111]/90 text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
            className="overflow-hidden border-t border-white/10 bg-[#080808]/98 lg:hidden"
          >
            <div className="mx-auto flex max-w-[1440px] flex-col gap-1.5 px-4 py-6 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[46px] items-center justify-between rounded-xl px-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#A1A1A1] transition-colors hover:bg-white/5 hover:text-[#FF6B00]"
                >
                  <span>{link.label}</span>
                  <span
                    className="h-2 w-2 rounded-full bg-[#FF6B00]/70"
                    aria-hidden="true"
                  />
                </a>
              ))}
              <a
                href={siteConfig.instagramPartnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="mt-4 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#080808] shadow-[0_0_24px_rgba(255,107,0,0.35)] transition-colors hover:bg-[#FF8C32]"
              >
                BECOME A SPONSOR
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
