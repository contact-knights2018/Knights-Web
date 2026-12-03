"use client";

import { motion } from "framer-motion";
import { Compass, Flame, Layers } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const pillars = [
  {
    number: "01",
    title: "ENGINEERING EXCELLENCE",
    description:
      "Turning engineering concepts into performance-driven machines.",
    icon: Compass,
  },
  {
    number: "02",
    title: "COMPETITIVE SPIRIT",
    description:
      "Pushing our limits through challenging motorsport competitions.",
    icon: Flame,
  },
  {
    number: "03",
    title: "TEAMWORK & INNOVATION",
    description:
      "Building stronger machines through collaboration and creativity.",
    icon: Layers,
  },
];

export function About() {
  return (
    <section
      id="about"
      className="bg-tech-grid-subtle relative border-t border-white/10 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionHeader
              label="WHO WE ARE"
              titleLines={["ENGINEERING", "THE THRILL."]}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4 rounded-3xl border border-white/10 bg-[#171717]/75 p-7 text-sm leading-relaxed text-[#A1A1A1] sm:p-8 sm:text-base lg:col-span-6"
          >
            <p className="text-base font-medium text-white sm:text-lg">
              KNIGHTS is a student-led racing team from Sri Ramakrishna
              Engineering College, Coimbatore.
            </p>
            <p>
              We bring together passionate engineering students to design,
              develop, and compete with high-performance go-karts.
            </p>
            <p>
              Our journey is driven by innovation, teamwork, precision
              engineering, and the pursuit of excellence on the track.
            </p>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#171717] p-7 transition-all duration-300 hover:border-[#FF6B00]/75 hover:shadow-[0_18px_45px_-15px_rgba(255,107,0,0.3)] sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-[#FF6B00]/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative mb-6 flex items-center justify-between">
                  <span className="font-display text-4xl tracking-wider text-[#FF6B00]">
                    {pillar.number}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#111111] text-[#A1A1A1] transition-all duration-300 group-hover:border-[#FF6B00]/60 group-hover:bg-[#FF6B00] group-hover:text-[#080808]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="relative font-display text-2xl tracking-wide text-white sm:text-[1.75rem]">
                  {pillar.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-[#A1A1A1]">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
