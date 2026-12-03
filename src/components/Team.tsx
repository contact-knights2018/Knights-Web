"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { UserRound } from "lucide-react";
import { teamMembers } from "@/data/team";
import { SectionHeader } from "./SectionHeader";

export function Team() {
  return (
    <section
      id="team"
      className="relative border-t border-white/10 bg-[#080808] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            label="THE PEOPLE BEHIND THE MACHINE"
            titleLines={["ONE TEAM.", "ONE MISSION."]}
            highlightSecondLine
          />
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
            Student engineers from Sri Ramakrishna Engineering College united by
            precision fabrication, simulation, and trackside focus.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              whileHover={{ y: -5 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#171717] transition-all duration-300 hover:border-[#FF6B00]/65 hover:shadow-[0_14px_34px_-14px_rgba(255,107,0,0.28)]"
            >
              {/* Photo or Clean Placeholder Frame */}
              <div className="bg-tech-grid-subtle relative aspect-[4/4] w-full overflow-hidden border-b border-white/10 bg-[#111111]">
                {member.photoPath ? (
                  <Image
                    src={member.photoPath}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-[#171717] text-[#A1A1A1] transition-colors duration-300 group-hover:border-[#FF6B00]/60 group-hover:text-[#FF6B00]">
                      <UserRound className="h-9 w-9" aria-hidden="true" />
                    </div>
                    <span className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
                      ROSTER PHOTO PLACEHOLDER
                    </span>
                  </div>
                )}

                <span
                  aria-hidden="true"
                  className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#080808]/90 px-3 py-1 font-display text-sm tracking-widest text-[#FF6B00]"
                >
                  #{member.initials}
                </span>
              </div>

              {/* Member Details */}
              <div className="p-6">
                <h3 className="font-display text-2xl tracking-wide text-white">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF6B00]">
                  {member.role}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#A1A1A1]">
                  {member.department}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
