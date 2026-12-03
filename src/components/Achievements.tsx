"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { achievements } from "@/data/achievements";
import { SectionHeader } from "./SectionHeader";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-t border-white/10 bg-[#080808] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            label="OUR TRACK RECORD"
            titleLines={["PROVEN ON", "THE TRACK."]}
            highlightSecondLine
          />
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
            Consistent national-level podium finishes across competitive student
            go-karting championships.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, index) => {
            const isFirst = item.rank === "AIR 1";
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -6, scale: 1.015 }}
                className={`group relative flex min-h-[215px] flex-col justify-between overflow-hidden rounded-3xl border bg-[#171717] p-6 transition-all duration-300 ${
                  isFirst
                    ? "border-white/10 hover:border-[#FF6B00]/80 hover:shadow-[0_18px_40px_-14px_rgba(255,107,0,0.35)]"
                    : "border-white/10 hover:border-zinc-300/70 hover:shadow-[0_18px_40px_-14px_rgba(212,212,216,0.2)]"
                }`}
              >
                {/* Top Rank Indicator */}
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`font-display text-5xl leading-none tracking-wide italic sm:text-[3.5rem] ${
                      isFirst ? "text-[#FF6B00]" : "text-zinc-300"
                    }`}
                  >
                    {item.rank}
                  </span>

                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300 ${
                      isFirst
                        ? "border-[#FF6B00]/40 bg-[#FF6B00]/15 text-[#FF6B00] group-hover:rotate-6 group-hover:bg-[#FF6B00] group-hover:text-[#080808]"
                        : "border-zinc-400/30 bg-zinc-400/10 text-zinc-300 group-hover:rotate-6 group-hover:bg-zinc-300 group-hover:text-[#080808]"
                    }`}
                  >
                    <Trophy className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                {/* Event Name */}
                <div className="mt-8 border-t border-white/10 pt-4">
                  <h3 className="font-display text-2xl tracking-wide text-white">
                    {item.event}
                  </h3>
                  {item.subtitle ? (
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-zinc-300">
                      {item.subtitle}
                    </p>
                  ) : (
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-[#A1A1A1]">
                      All India Rank
                    </p>
                  )}
                </div>

                {/* Bottom Accent Pill */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-6 bottom-0 h-[3px] rounded-t-full transition-opacity duration-300 ${
                    isFirst
                      ? "bg-[#FF6B00] opacity-75 group-hover:opacity-100"
                      : "bg-zinc-400 opacity-45 group-hover:opacity-90"
                  }`}
                />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
