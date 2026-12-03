"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { partnershipTiers, sponsorshipBenefits } from "@/data/sponsors";
import { SectionHeader } from "./SectionHeader";

export function Sponsorship() {
  const handleSelectPartnership = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("knights:select-enquiry", { detail: "Sponsorship" }),
      );
    }
  };

  return (
    <section
      id="sponsorship"
      className="bg-tech-grid-subtle relative border-t border-white/10 bg-[#111111] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <SectionHeader
              label="POWERING OUR JOURNEY"
              titleLines={["GREAT MACHINES", "ARE BUILT TOGETHER."]}
            />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-6 max-w-xl space-y-3 text-sm leading-relaxed text-[#A1A1A1] sm:text-base"
            >
              <p className="font-medium text-white">
                Behind every great performance is a partnership built on trust,
                innovation, and shared ambition.
              </p>
              <p>
                Partner with KNIGHTS and become part of our journey in
                engineering excellence and competitive racing.
              </p>
            </motion.div>

            <div className="mt-8">
              <a
                href="#contact"
                onClick={handleSelectPartnership}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#080808] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF8C32]"
              >
                DISCUSS A PARTNERSHIP
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Simple Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-3xl border border-white/10 bg-[#171717] p-7 sm:p-9 lg:col-span-6"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
                PARTNERSHIP LEVELS
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {partnershipTiers.map((tier) => (
                  <div
                    key={tier}
                    className="rounded-2xl border border-white/10 bg-[#111111] px-4 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:border-[#FF6B00]/50"
                  >
                    {tier}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                WHAT PARTNERSHIPS INCLUDE
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {sponsorshipBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-2.5 text-sm text-[#D4D4D4]"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#FF6B00]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
