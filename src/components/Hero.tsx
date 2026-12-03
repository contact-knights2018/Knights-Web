"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Zap } from "lucide-react";
import { siteConfig } from "@/data/site";

const tickerItems = [
  "CAR #05",
  "BUILT TO ENGINEER",
  "BORN TO RACE",
  "SREC — COIMBATORE",
  "6× AIR 1 NATIONAL FINISHES",
  "PRECISION CHASSIS",
];

export function Hero() {
  return (
    <section
      id="home"
      className="bg-tech-grid-subtle relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#080808] pt-24 sm:pt-28"
    >
      {/* Furious Speed Stripes & Orange Ambient Energy */}
      <div
        aria-hidden="true"
        className="bg-speed-stripes pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[480px] w-[480px] rounded-full bg-[#FF6B00]/18 blur-[130px] sm:h-[620px] sm:w-[620px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -left-24 h-[340px] w-[340px] rounded-full bg-[#FF6B00]/10 blur-[120px]"
      />

      {/* Decorative #05 Number Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-16 z-0 select-none font-display text-[8rem] leading-none tracking-tight text-white/[0.045] italic sm:right-10 sm:bottom-20 sm:text-[12rem] lg:text-[16rem]"
      >
        #05
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-4 py-8 sm:px-6 lg:px-10">
        <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Aggressive Typography & Actions */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#FF6B00]/40 bg-[#111111]/90 px-4 py-2 shadow-[0_0_24px_rgba(255,107,0,0.16)]"
            >
              <Zap className="h-3.5 w-3.5 text-[#FF6B00]" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white sm:text-xs">
                SREC | COIMBATORE, INDIA
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
              className="font-display text-[3.75rem] leading-[0.86] tracking-wide text-white sm:text-[5.25rem] md:text-[6rem] xl:text-[7.25rem]"
            >
              <span className="block">BUILT TO</span>
              <span className="block">ENGINEER.</span>
              <span className="block">BORN TO</span>
              <span className="block italic">
                <span className="text-[#FF6B00] drop-shadow-[0_0_25px_rgba(255,107,0,0.45)]">
                  RACE
                </span>
                .
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
              className="mt-6 max-w-xl text-sm leading-relaxed text-[#D4D4D4] sm:text-base md:text-lg"
            >
              We are KNIGHTS — a team of passionate engineering minds pushing the
              boundaries of design, performance, and innovation through
              competitive go-karting.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href="#about"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full border border-white/25 bg-[#111111]/90 px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6B00] hover:bg-[#171717]"
              >
                EXPLORE OUR JOURNEY
                <ArrowDownRight
                  className="h-4 w-4 text-[#FF6B00] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={siteConfig.instagramPartnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#FF6B00] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#080808] shadow-[0_0_30px_rgba(255,107,0,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF8C32] hover:shadow-[0_0_40px_rgba(255,107,0,0.65)]"
              >
                BECOME A SPONSOR
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Right Column — Actual KNIGHTS #05 Kart Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="group relative mx-auto max-w-[440px] lg:max-w-none">
              {/* Outer Glowing Racing Aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[2rem] bg-[#FF6B00]/20 opacity-75 blur-xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#111111] shadow-2xl transition-colors duration-300 group-hover:border-[#FF6B00]/60">
                <Image
                  src="/images/kart/knights-kart-actual.png"
                  alt="Actual KNIGHTS #05 black and orange go-kart on track built by SREC"
                  width={864}
                  height={1296}
                  priority
                  sizes="(max-width: 768px) 92vw, (max-width: 1024px) 440px, 40vw"
                  className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                />

                {/* Edge Blend Gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/25"
                />

                {/* Top Floating Badge */}
                <div className="absolute top-4 right-4 rounded-full border border-[#FF6B00]/50 bg-[#080808]/85 px-3.5 py-1.5 backdrop-blur-md">
                  <span className="font-display text-lg tracking-wider text-[#FF6B00]">
                    #05
                  </span>
                </div>

                {/* Bottom Overlay Bar */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-white/15 bg-[#080808]/85 px-5 py-3.5 backdrop-blur-md">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
                      TRACK MACHINE
                    </p>
                    <p className="font-display text-xl tracking-wider text-white">
                      KNIGHTS // #05
                    </p>
                  </div>
                  <span className="rounded-full bg-[#FF6B00] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#080808]">
                    SREC
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Dynamic Kinetic Racing Ticker Strip */}
      <div className="relative z-10 overflow-hidden border-y border-white/10 bg-[#111111]/90 py-3">
        <div className="animate-marquee-fast flex w-max items-center gap-8 whitespace-nowrap">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-lg tracking-[0.16em] text-white/85">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#FF6B00]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
