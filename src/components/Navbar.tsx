"use client";

import { useEffect, useState } from "react";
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
          ? "border-b border-white/10 bg-[#080808]/95 backdrop-blur-md"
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
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center border border-[#FF6B00]/60 bg-[#FF6B00]/10 font-display text-lg text-[#FF6B00] transition-colors duration-200 group-hover:bg-[#FF6B00] group-hover:text-[#080808]"
          >
            05
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-[0.14em] text-white sm:text-3xl">
              {siteConfig.name}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#A1A1A1]">
              SREC MOTORSPORTS
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A1A1A1] transition-colors duration-200 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#FF6B00] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden min-h-[44px] items-center gap-2 bg-[#FF6B00] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#080808] transition-all duration-200 hover:bg-[#FF8C32] sm:inline-flex"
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
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#111111]/80 text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] lg:hidden"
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
            <div className="mx-auto flex max-w-[1440px] flex-col gap-1 px-4 py-6 sm:px-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[46px] items-center justify-between border-b border-white/5 px-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#A1A1A1] transition-colors hover:text-[#FF6B00]"
                >
                  <span>{link.label}</span>
                  <span className="h-1.5 w-1.5 bg-[#FF6B00]/60" aria-hidden="true" />
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-4 inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#FF6B00] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#080808] transition-colors hover:bg-[#FF8C32]"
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
