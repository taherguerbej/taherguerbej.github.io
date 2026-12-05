"use client";

import { useState, type FC } from "react";
import { motion } from "motion/react";
import { useContent } from "@/components/i18n/locale-provider";

/**
 * The "secret component" under the orbit: a glowing card whose message is
 * blurred until the visitor points at it, taps it or tabs to it. The text
 * is always in the DOM, so screen readers read it normally.
 */
export const FocusSecret: FC = () => {
  const { ui } = useContent();
  const { secret } = ui.focus;
  const [revealed, setRevealed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative mx-auto mt-6 max-w-3xl lg:mt-0"
    >
      {/* trace from the orbit down to the card (desktop) */}
      <div
        aria-hidden
        className="mx-auto mb-0 hidden h-16 w-px bg-[linear-gradient(to_bottom,transparent,rgba(139,124,246,0.8))] lg:block"
      />

      <button
        type="button"
        onClick={() => setRevealed((value) => !value)}
        onMouseEnter={() => setRevealed(true)}
        onFocus={() => setRevealed(true)}
        aria-expanded={revealed}
        className="group relative block w-full rounded-3xl p-px text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-aqua"
      >
        {/* animated gradient border */}
        <span
          aria-hidden
          className={`focus-secret-border absolute inset-0 rounded-3xl bg-[conic-gradient(from_var(--secret-angle),#8b7cf6,#22d3ee,#3b5bff,#8b7cf6)] transition-opacity duration-500 ${
            revealed ? "opacity-100" : "opacity-60"
          }`}
        />
        <span
          className={`relative flex flex-col items-center gap-4 rounded-[calc(1.5rem-1px)] bg-[#070b1f] px-6 py-8 text-center transition-shadow duration-500 md:px-12 ${
            revealed ? "shadow-[0_0_60px_rgba(139,124,246,0.35)]" : ""
          }`}
        >
          {/* small locked / unlocked chip */}
          <span
            aria-hidden
            className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 transition-colors duration-500 ${
              revealed
                ? "border-lavender bg-lavender/15 text-lavender shadow-[0_0_24px_rgba(139,124,246,0.6)]"
                : "border-white/25 text-white/60"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d={revealed ? "M8 11V7a4 4 0 0 1 7.5-2" : "M8 11V7a4 4 0 0 1 8 0v4"} />
            </svg>
          </span>

          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-lavender">
            {secret.eyebrow}
          </span>
          <span className="text-2xl font-bold text-white md:text-3xl">{secret.title}</span>

          <span
            className={`max-w-2xl text-base leading-relaxed text-neutral-300 transition-[filter,opacity] duration-700 md:text-lg ${
              revealed ? "opacity-100 blur-0" : "select-none opacity-70 blur-[6px]"
            }`}
          >
            {secret.text}
          </span>

          <span
            className={`flex flex-wrap justify-center gap-2 transition-[filter,opacity] duration-700 ${
              revealed ? "opacity-100 blur-0" : "opacity-60 blur-[4px]"
            }`}
          >
            {secret.traits.map((trait) => (
              <span
                key={trait}
                className="rounded-full border border-lavender/40 bg-lavender/10 px-3 py-1 text-xs font-semibold text-white/90"
              >
                {trait}
              </span>
            ))}
          </span>

          <span
            aria-hidden
            className={`text-[11px] uppercase tracking-[0.3em] text-white/40 transition-opacity duration-300 ${
              revealed ? "opacity-0" : "opacity-100"
            }`}
          >
            {secret.reveal} ✦
          </span>
        </span>
      </button>
    </motion.div>
  );
};
