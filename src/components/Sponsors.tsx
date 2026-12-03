"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { sponsors } from "@/data/sponsors";
import { siteConfig } from "@/data/site";
import { SectionHeader } from "./SectionHeader";

export function Sponsors() {
  // Duplicate array for a seamless continuous marquee loop
  const marqueeSponsors = [...sponsors, ...sponsors];

  return (
    <section
      id="partners"
      className="relative overflow-hidden border-t border-white/10 bg-[#080808] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          label="POWERED BY OUR PARTNERS"
          titleLines={["OUR PARTNERS.", "OUR PERFORMANCE."]}
          highlightSecondLine
          align="center"
          description="Organizations and technical leaders standing behind our engineering, testing, and trackside execution."
        />
      </div>

      {/* Infinite Sponsor Logo Carousel */}
      <div className="relative mt-14 w-full overflow-hidden">
        {/* Left & Right Gradient Fade Masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#080808] to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#080808] to-transparent sm:w-28"
        />

        <div className="group/marquee flex w-full overflow-hidden py-2">
          <div className="animate-marquee flex w-max shrink-0 items-stretch gap-5 pr-5 group-hover/marquee:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-4">
            {marqueeSponsors.map((sponsor, index) => (
              <article
                key={`${sponsor.id}-${index}`}
                aria-hidden={index >= sponsors.length}
                className="group relative flex h-[196px] w-[250px] shrink-0 flex-col items-center justify-between rounded-3xl border border-white/10 bg-[#111111] px-6 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#FF6B00]/75 hover:bg-[#171717] hover:shadow-[0_14px_34px_-12px_rgba(255,107,0,0.3)] sm:w-[270px]"
              >
                {/* Top Orange Accent Pill */}
                <div
                  aria-hidden="true"
                  className="h-[3px] w-10 rounded-full bg-white/20 transition-all duration-300 group-hover:w-16 group-hover:bg-[#FF6B00]"
                />

                {/* Official Sponsor Logo */}
                <div className="relative my-3 flex h-16 w-full items-center justify-center px-2">
                  <Image
                    src={sponsor.logoPath}
                    alt={`${sponsor.name} official logo`}
                    width={190}
                    height={64}
                    className="max-h-14 w-auto max-w-[175px] object-contain opacity-80 grayscale transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                </div>

                {/* Partner Category */}
                <div className="w-full border-t border-white/10 pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#A1A1A1] transition-colors duration-300 group-hover:text-[#FF8C32]">
                    {sponsor.category}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Next Partner Callout */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mt-12 overflow-hidden rounded-3xl border border-white/15 bg-[#111111] px-6 py-10 text-center sm:px-10 sm:py-12"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-5 h-[3px] w-16 rounded-full bg-[#FF6B00]"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#FF6B00]">
            PARTNERSHIP OPPORTUNITY
          </p>
          <h3 className="mt-3 font-display text-4xl tracking-wide text-white sm:text-5xl">
            YOUR BRAND COULD BE NEXT.
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
            Join KNIGHTS and become part of our journey in engineering
            excellence and competitive racing.
          </p>
          <div className="mt-7 flex justify-center">
            <a
              href={siteConfig.instagramPartnerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#080808] shadow-[0_0_24px_rgba(255,107,0,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF8C32]"
            >
              BECOME OUR SPONSOR
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
