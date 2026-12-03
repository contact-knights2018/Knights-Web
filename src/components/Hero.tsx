"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="bg-tech-grid-subtle relative flex min-h-[100svh] items-center overflow-hidden bg-[#080808] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Subtle Ambient Racing Orange Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-0 h-[420px] w-[420px] rounded-full bg-[#FF6B00]/10 blur-[120px] sm:h-[540px] sm:w-[540px]"
      />

      {/* Decorative #05 Number Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 z-0 select-none font-display text-[7.5rem] leading-none tracking-tight text-white/[0.04] sm:right-10 sm:bottom-8 sm:text-[11rem] lg:text-[15rem]"
      >
        #05
      </div>

      {/* Main Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Headline & CTA */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mb-6 inline-flex items-center gap-3 border border-white/15 bg-[#111111]/90 px-3.5 py-2"
            >
              <span className="h-2 w-2 bg-[#FF6B00]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white sm:text-xs">
                SREC MOTORSPORTS | COIMBATORE, INDIA
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
              className="font-display text-[3.5rem] leading-[0.88] tracking-wide text-white sm:text-[5rem] md:text-[5.75rem] xl:text-[6.75rem]"
            >
              <span className="block">BUILT TO</span>
              <span className="block">ENGINEER.</span>
              <span className="block">BORN TO</span>
              <span className="block">
                <span className="text-[#FF6B00]">RACE</span>.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
              className="mt-6 max-w-xl text-sm leading-relaxed text-[#A1A1A1] sm:text-base md:text-lg"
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
                className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 border border-white/25 bg-[#111111] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-200 hover:border-[#FF6B00] hover:bg-[#171717]"
              >
                EXPLORE OUR JOURNEY
                <ArrowDownRight
                  className="h-4 w-4 text-[#FF6B00] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#FF6B00] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#080808] transition-all duration-200 hover:bg-[#FF8C32]"
              >
                BECOME A SPONSOR
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>

            {/* Telemetry Accent Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs uppercase tracking-[0.2em] text-[#A1A1A1]"
            >
              <span className="flex items-center gap-2 text-white">
                <span className="h-[2px] w-4 bg-[#FF6B00]" aria-hidden="true" />
                CAR #05
              </span>
              <span>SRI RAMAKRISHNA ENGINEERING COLLEGE</span>
            </motion.div>
          </div>

          {/* Right Column — Actual KNIGHTS #05 Go-Kart Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[440px] lg:max-w-none">
              {/* Racing Orange Corner Accents */}
              <span
                aria-hidden="true"
                className="absolute -top-2 -left-2 z-20 h-6 w-6 border-t-2 border-l-2 border-[#FF6B00]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-2 -bottom-2 z-20 h-6 w-6 border-r-2 border-b-2 border-[#FF6B00]"
              />

              <div className="relative overflow-hidden border border-white/15 bg-[#111111]">
                <Image
                  src="/images/kart/knights-kart-actual.png"
                  alt="Actual KNIGHTS #05 black and orange go-kart on track built by SREC Motorsports"
                  width={864}
                  height={1296}
                  priority
                  sizes="(max-width: 768px) 92vw, (max-width: 1024px) 440px, 40vw"
                  className="h-auto w-full object-contain"
                />

                {/* Subtle Dark Edge Vignette into #080808 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/35"
                />

                {/* Bottom Overlay Tag */}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/10 bg-[#080808]/80 px-5 py-3.5 backdrop-blur-sm">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF6B00]">
                      COMPETITION MACHINE
                    </p>
                    <p className="font-display text-xl tracking-wider text-white">
                      KNIGHTS // #05
                    </p>
                  </div>
                  <span className="border border-[#FF6B00]/50 bg-[#FF6B00]/15 px-2.5 py-1 font-display text-lg tracking-wider text-[#FF6B00]">
                    #05
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
