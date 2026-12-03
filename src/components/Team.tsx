"use client";

import { motion } from "framer-motion";
import { teamMembers, type TeamMember } from "@/data/team";
import { SectionHeader } from "./SectionHeader";

function MemberCard({
  member,
  index,
  isDuplicate = false,
}: {
  member: TeamMember;
  index: number;
  isDuplicate?: boolean;
}) {
  return (
    <motion.article
      aria-hidden={isDuplicate}
      whileHover={{
        y: -8,
        scale: 1.03,
        rotate: index % 2 === 0 ? -0.75 : 0.75,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className={`group relative flex w-[235px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border bg-[#171717] p-5 transition-colors duration-300 sm:w-[255px] ${
        member.isLead
          ? "border-[#FF6B00]/30 hover:border-[#FF6B00] hover:shadow-[0_14px_34px_-10px_rgba(255,107,0,0.38)]"
          : "border-white/10 hover:border-[#FF6B00]/75 hover:shadow-[0_14px_34px_-10px_rgba(255,107,0,0.28)]"
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full border border-white/10 bg-[#111111] px-2.5 py-0.5 font-display text-sm tracking-widest text-[#FF6B00]">
          #{member.number}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] ${
            member.isLead
              ? "bg-[#FF6B00]/15 text-[#FF8C32]"
              : "bg-white/5 text-[#A1A1A1]"
          }`}
        >
          {member.isLead ? "LEADERSHIP" : "CREW"}
        </span>
      </div>

      {/* Name & Position */}
      <div className="mt-5">
        <h3 className="font-display text-2xl leading-tight tracking-wide text-white transition-colors duration-200 group-hover:text-[#FF8C32]">
          {member.name}
        </h3>
        <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A1A1A1]">
          {member.position}
        </p>
      </div>

      {/* Kinetic Shifting Bottom Strip */}
      <div
        aria-hidden="true"
        className="mt-4 h-[3px] w-10 rounded-full bg-[#FF6B00]/50 transition-all duration-300 group-hover:w-full group-hover:bg-[#FF6B00]"
      />
    </motion.article>
  );
}

export function Team() {
  const leadsRow = teamMembers.slice(0, 9);
  const crewRow = teamMembers.slice(9);

  return (
    <section
      id="team"
      className="bg-tech-grid-subtle relative overflow-hidden border-t border-white/10 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            label="THE PEOPLE BEHIND THE MACHINE"
            titleLines={["ONE TEAM.", "ONE MISSION."]}
            highlightSecondLine
          />
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
            The 18 engineers and racers of KNIGHTS from Sri Ramakrishna
            Engineering College driving design, build, and race execution.
          </p>
        </div>
      </div>

      {/* Dual Opposite-Direction Infinite Card-Shifting Carousel */}
      <div className="relative mt-14 space-y-5">
        {/* Left & Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#111111] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#111111] to-transparent sm:w-24"
        />

        {/* Track 1: Leadership & Heads (Scrolls Left) */}
        <div className="group/track1 flex w-full overflow-hidden py-2">
          <div className="animate-marquee-slow flex w-max shrink-0 items-stretch gap-4 pr-4 group-hover/track1:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-4">
            {[...leadsRow, ...leadsRow].map((member, idx) => (
              <MemberCard
                key={`lead-${member.id}-${idx}`}
                member={member}
                index={idx}
                isDuplicate={idx >= leadsRow.length}
              />
            ))}
          </div>
        </div>

        {/* Track 2: Team Members (Scrolls Right) */}
        <div className="group/track2 flex w-full overflow-hidden py-2">
          <div className="animate-marquee-reverse flex w-max shrink-0 items-stretch gap-4 pr-4 group-hover/track2:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-4">
            {[...crewRow, ...crewRow].map((member, idx) => (
              <MemberCard
                key={`crew-${member.id}-${idx}`}
                member={member}
                index={idx}
                isDuplicate={idx >= crewRow.length}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
