"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  label: string;
  titleLines: [string, string];
  highlightSecondLine?: boolean;
  align?: "left" | "center";
  description?: string;
}

export function SectionHeader({
  label,
  titleLines,
  highlightSecondLine = false,
  align = "left",
  description,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
    >
      <div
        className={`mb-4 flex items-center gap-3 ${
          isCentered ? "justify-center" : ""
        }`}
      >
        <span className="h-[3px] w-9 rounded-full bg-[#FF6B00]" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#FF6B00]">
          {label}
        </span>
      </div>
      <h2 className="font-display text-5xl leading-[0.95] tracking-wide text-white sm:text-6xl lg:text-7xl">
        <span className="block">{titleLines[0]}</span>
        <span
          className={`block ${highlightSecondLine ? "text-[#FF6B00]" : "text-white"}`}
        >
          {titleLines[1]}
        </span>
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-relaxed text-[#A1A1A1] sm:text-lg ${
            isCentered ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
