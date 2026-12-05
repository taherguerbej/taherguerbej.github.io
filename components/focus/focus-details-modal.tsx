"use client";

import { useEffect, useRef, type FC } from "react";
import { motion } from "motion/react";
import { useContent } from "@/components/i18n/locale-provider";
import { type FocusDetailsModalProps } from "@/types/focus-types";
import { FOCUS_CATEGORIES } from "@/types/portfolio-types";

/**
 * Deep dive behind a Focus card: a lead line, then one block per technique.
 * Same frame as the case-study modal (Escape, click outside or the close
 * button closes it; page scroll is locked while it is open).
 */
export const FocusDetailsModal: FC<FocusDetailsModalProps> = ({ area, onClose }) => {
  const { ui } = useContent();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      dialog?.close();
      document.body.style.overflow = previous;
    };
  }, []);

  const close = () => {
    // Leave the browser's modal focus scope before restoring the opener.
    dialogRef.current?.close();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-modal="true"
      aria-labelledby="focus-details-title"
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto border-0 bg-black/75 p-4 text-white backdrop-blur-md backdrop:bg-transparent open:flex open:justify-center md:items-start md:py-12"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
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
          onClick={close}
          aria-label={ui.focus.close}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/close.svg" className="h-5 w-5" alt="" />
        </button>

        <div className="flex items-center gap-4 pr-8 sm:pr-12">
          <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-aqua/70 text-aqua shadow-[0_0_24px_rgba(34,211,238,0.4)] sm:flex">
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
          <div className="min-w-0 break-words">
            <p className="text-[10px] uppercase tracking-[0.3em] text-aqua/80">{ui.focus.eyebrow}</p>
            <h3 id="focus-details-title" className="text-2xl font-bold text-white md:text-3xl">
              {area.title}
            </h3>
          </div>
        </div>
        <p className="mt-5 text-base leading-relaxed text-neutral-300 md:text-lg">{area.details.lead}</p>

        <div className="mt-8 space-y-8">
          {FOCUS_CATEGORIES.map((category) => (
            <section key={category} aria-labelledby={`focus-${category}`}>
              <h4 id={`focus-${category}`} className="mb-4 text-sm font-semibold text-aqua">
                {ui.focus.categories[category]}
              </h4>
              <div className="grid gap-4 md:grid-cols-2">
                {area.details.topics.filter((topic) => topic.category === category).map((topic) => (
                  <div key={topic.title} className="min-w-0 rounded-2xl border border-aqua/15 bg-white/[0.03] p-5 first:last:md:col-span-2">
                    <h5 className="text-base font-semibold text-white">{topic.title}</h5>
                    <ul className="mt-3 space-y-2.5">
                      {topic.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-neutral-300">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-aqua/60" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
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
              onClick={close}
              className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs text-white/85 transition-colors hover:border-aqua/50 hover:text-white"
            >
              {place}
            </a>
          ))}
        </div>
      </motion.div>
    </dialog>
  );
};
