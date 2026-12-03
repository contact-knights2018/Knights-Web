"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { sponsorshipTiers } from "@/data/sponsors";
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
      className="bg-tech-grid-subtle relative border-t border-white/10 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeader
              label="POWERING OUR JOURNEY"
              titleLines={["GREAT MACHINES", "ARE BUILT TOGETHER."]}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-3 text-sm leading-relaxed text-[#A1A1A1] sm:text-base lg:col-span-5"
          >
            <p className="font-medium text-white">
              Behind every great performance is a partnership built on trust,
              innovation, and shared ambition.
            </p>
            <p>
              Partner with KNIGHTS and become part of our journey in engineering
              excellence and competitive motorsport.
            </p>
          </motion.div>
        </div>

        {/* 4 Sponsorship Opportunity Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {sponsorshipTiers.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className={`group relative flex flex-col justify-between border bg-[#171717] p-7 transition-all duration-300 ${
                item.featured
                  ? "border-[#FF6B00]/60 hover:border-[#FF6B00]"
                  : "border-white/10 hover:border-[#FF6B00]/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
                    {item.code}
                  </span>
                  {item.featured ? (
                    <span className="border border-[#FF6B00]/40 bg-[#FF6B00]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF6B00]">
                      FLAGSHIP
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 font-display text-3xl tracking-wide text-white">
                  {item.tier}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1]">
                  {item.summary}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
                    PARTNERSHIP VALUE
                  </p>
                  <ul className="space-y-2.5">
                    {item.benefits.map((benefit) => (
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
              </div>

              <a
                href="#contact"
                onClick={handleSelectPartnership}
                className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-200 ${
                  item.featured
                    ? "bg-[#FF6B00] text-[#080808] hover:bg-[#FF8C32]"
                    : "border border-white/20 bg-[#111111] text-white hover:border-[#FF6B00] hover:text-[#FF6B00]"
                }`}
              >
                DISCUSS A PARTNERSHIP
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
