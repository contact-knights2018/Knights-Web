"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { sponsors } from "@/data/sponsors";
import { SectionHeader } from "./SectionHeader";

export function Sponsors() {
  return (
    <section
      id="partners"
      className="relative border-t border-white/10 bg-[#080808] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          label="POWERED BY OUR PARTNERS"
          titleLines={["OUR PARTNERS.", "OUR PERFORMANCE."]}
          highlightSecondLine
          align="center"
          description="Organizations and technical leaders standing behind our engineering, testing, and trackside execution."
        />

        {/* Symmetrical 5-Partner Logo Grid */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {sponsors.map((sponsor, index) => (
            <motion.article
              key={sponsor.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group relative flex min-h-[190px] flex-col items-center justify-between border border-white/10 bg-[#111111] px-5 py-7 text-center transition-all duration-300 hover:border-[#FF6B00]/65 hover:bg-[#171717]"
            >
              {/* Top Orange Accent Line */}
              <div
                aria-hidden="true"
                className="h-[2px] w-10 bg-white/20 transition-all duration-300 group-hover:w-16 group-hover:bg-[#FF6B00]"
              />

              {/* Clean Typographic Wordmark (Grayscale -> Crisp White + Orange Accent on Hover) */}
              <div className="my-5 flex flex-1 items-center justify-center">
                <span className="font-display text-2xl tracking-[0.1em] text-zinc-400 grayscale transition-all duration-300 group-hover:text-white group-hover:grayscale-0 sm:text-[1.65rem]">
                  {sponsor.name}
                </span>
              </div>

              {/* Category */}
              <div className="w-full border-t border-white/10 pt-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A1A1A1] transition-colors duration-300 group-hover:text-[#FF8C32]">
                  {sponsor.category}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Next Partner Callout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mt-14 overflow-hidden border border-white/15 bg-[#111111] px-6 py-10 text-center sm:px-10 sm:py-12"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2px] bg-[#FF6B00]"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#FF6B00]">
            PARTNERSHIP OPPORTUNITY
          </p>
          <h3 className="mt-3 font-display text-4xl tracking-wide text-white sm:text-5xl">
            YOUR BRAND COULD BE NEXT.
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
            Join KNIGHTS and become part of our journey in engineering
            excellence and competitive motorsport.
          </p>
          <div className="mt-7 flex justify-center">
            <a
              href="#contact"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#FF6B00] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#080808] transition-colors duration-200 hover:bg-[#FF8C32]"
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
