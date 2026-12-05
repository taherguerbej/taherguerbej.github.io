"use client";

import { useRef, type FC } from "react";
import { motion, useInView } from "motion/react";
import { fadeInUp } from "@/animations/scroll-animations";
import { useContent } from "@/components/i18n/locale-provider";

/**
 * Tunisia → France → Germany → the next, still unknown stop (the PFE
 * internship), in one row under the About cards (two per row on phones).
 */
export const AboutJourney: FC = () => {
  const { journey } = useContent();
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.ol
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
      className="grid grid-cols-2 gap-4 sm:grid-cols-4"
    >
      {journey.map((stop, index) => (
        <li
          key={stop.city}
          className={`relative rounded-xl px-4 py-3 ${
            stop.upcoming
              ? "border border-dashed border-aqua/50 bg-aqua/[0.04]"
              : "border border-white/10 bg-white/[0.03]"
          }`}
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-aqua/80">
            {String(index + 1).padStart(2, "0")} · {stop.country}
          </p>
          <p
            className={`mt-1 font-semibold ${
              stop.upcoming ? "text-gradient" : "text-white"
            }`}
          >
            {stop.city}
            {stop.upcoming && (
              <span aria-hidden className="ml-1.5 inline-block animate-pulse text-aqua">
                ●
              </span>
            )}
          </p>
          <p className="text-xs text-neutral-400">{stop.label}</p>
          {index < journey.length - 1 && (
            <span
              aria-hidden
              className={`absolute -right-3 top-1/2 z-10 -translate-y-1/2 text-aqua/70 ${
                index % 2 ? "hidden sm:block" : ""
              }`}
            >
              →
            </span>
          )}
        </li>
      ))}
    </motion.ol>
  );
};
