"use client";

import { useEffect, useRef, type FC } from "react";
import { motion } from "motion/react";
import { useContent } from "@/components/i18n/locale-provider";
import { type FocusDetailsModalProps } from "@/types/focus-types";

/**
 * Deep dive behind a Focus card: a lead line, then one block per technique.
 * Same frame as the case-study modal (Escape, click outside or the close
 * button closes it; page scroll is locked while it is open).
 */
export const FocusDetailsModal: FC<FocusDetailsModalProps> = ({ area, onClose }) => {
  const { ui } = useContent();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="focus-details-title"
      className="fixed inset-0 z-50 flex w-full justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-md md:items-start md:py-12"
      onClick={onClose}
    >
      <motion.div
        onClick={(event) => event.stopPropagation()}
        className="relative h-fit w-full max-w-4xl glass-strong !bg-midnight/95 p-6 md:p-10"
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label={ui.focus.close}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/close.svg" className="h-5 w-5" alt="" />
        </button>

        <div className="flex items-center gap-4 pr-12">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-aqua/70 text-aqua shadow-[0_0_24px_rgba(34,211,238,0.4)]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-7 w-7"
              aria-hidden
            >
              <path d={area.icon} />
            </svg>
          </span>
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-aqua/80">{ui.focus.eyebrow}</p>
            <h3 id="focus-details-title" className="text-2xl font-bold text-white md:text-3xl">
              {area.title}
            </h3>
          </div>
        </div>
        <p className="mt-5 text-base leading-relaxed text-neutral-300 md:text-lg">{area.details.lead}</p>

        {/* Two flowing columns, so short blocks don't stretch to match tall ones. */}
        <div className="mt-8 gap-5 md:columns-2">
          {area.details.topics.map((topic) => (
            <section
              key={topic.title}
              className="mb-5 break-inside-avoid rounded-2xl border border-aqua/15 bg-white/[0.03] p-5"
            >
              <h4 className="flex items-center gap-2 text-base font-semibold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-aqua shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                {topic.title}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {topic.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-neutral-300">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-aqua/60" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
          <span className="mr-1 text-[10px] uppercase tracking-[0.3em] text-aqua/70">
            {ui.focus.appliedIn}
          </span>
          {area.appliedIn.map((place) => (
            <a
              key={place}
              href="#work"
              onClick={onClose}
              className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs text-white/85 transition-colors hover:border-aqua/50 hover:text-white"
            >
              {place}
            </a>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
