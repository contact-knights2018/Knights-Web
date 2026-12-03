"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Box,
  Cpu,
  Gauge,
  Settings,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const capabilities = [
  {
    code: "01",
    title: "CHASSIS DESIGN",
    summary:
      "Tubular spaceframe layout engineered for structural integrity, driver ergonomics, and balanced weight distribution.",
    icon: ShieldCheck,
  },
  {
    code: "02",
    title: "CAD & 3D MODELING",
    summary:
      "Full-vehicle digital assemblies and parametric part modeling to validate packaging, clearances, and serviceability.",
    icon: Box,
  },
  {
    code: "03",
    title: "CAE & SIMULATION",
    summary:
      "Finite element structural evaluation and load-path analysis prior to fabrication and track deployment.",
    icon: Cpu,
  },
  {
    code: "04",
    title: "POWERTRAIN",
    summary:
      "Drivetrain integration, intake optimization, gearing setup, and thermal reliability tuned for sprint and endurance events.",
    icon: Gauge,
  },
  {
    code: "05",
    title: "FABRICATION",
    summary:
      "In-house jigging, precision cutting, welding, and assembly executed by student engineers to competition standards.",
    icon: Wrench,
  },
  {
    code: "06",
    title: "VEHICLE ENGINEERING",
    summary:
      "Steering geometry, braking integration, and trackside setup refinement uniting every subsystem on the circuit.",
    icon: Settings,
  },
];

export function Engineering() {
  return (
    <section
      id="engineering"
      className="bg-tech-grid relative border-t border-white/10 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionHeader
          label="BEYOND THE TRACK"
          titleLines={["PRECISION IN", "EVERY COMPONENT."]}
          description="Every KNIGHTS race kart is conceived, simulated, fabricated, and refined in-house by student engineers."
        />

        {/* Featured Hardware & Chassis Image Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-12 overflow-hidden border border-white/10 bg-[#080808]"
        >
          <div className="grid lg:grid-cols-12">
            <div className="relative aspect-[16/9] w-full overflow-hidden lg:col-span-8 lg:aspect-auto lg:min-h-[420px]">
              <Image
                src="/images/engineering/knights-chassis-detail.jpg"
                alt="KNIGHTS #05 tubular chassis, front steering linkage, and sidepod engineering detail"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#080808]/75"
              />
            </div>

            <div className="flex flex-col justify-between border-t border-white/10 bg-[#171717] p-7 sm:p-9 lg:col-span-4 lg:border-t-0 lg:border-l">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF6B00]">
                    CHASSIS ARCHITECTURE
                  </span>
                  <span className="font-display text-2xl text-white/30">
                    #05
                  </span>
                </div>
                <h3 className="mt-4 font-display text-3xl tracking-wide text-white sm:text-4xl">
                  DESIGNED FOR THE APEX
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A1A1]">
                  From digital twin modeling in SolidWorks and structural
                  validation in ANSYS to precision shop-floor fabrication, our
                  engineering workflow bridges academic theory with race-day
                  durability.
                </p>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#A1A1A1]">
                  <span>PLATFORM</span>
                  <span className="font-semibold text-white">KNIGHTS #05</span>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#A1A1A1]">
                  <span>DEVELOPMENT</span>
                  <span className="font-semibold text-[#FF6B00]">
                    IN-HOUSE STUDENT TEAM
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 6 Capability Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, index) => {
            const Icon = cap.icon;
            return (
              <motion.article
                key={cap.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative border border-white/10 bg-[#171717] p-6 transition-all duration-300 hover:border-[#FF6B00]/60 sm:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF6B00]">
                    SYS // {cap.code}
                  </span>
                  <Icon
                    className="h-5 w-5 text-[#A1A1A1] transition-colors duration-300 group-hover:text-[#FF6B00]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-display text-2xl tracking-wide text-white">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1A1]">
                  {cap.summary}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
