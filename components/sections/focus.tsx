"use client";

import { useCallback, useRef, useState, type FC } from "react";
import { motion } from "motion/react";
import { FocusCore } from "@/components/focus/focus-core";
import { FocusOrbit } from "@/components/focus/focus-orbit";
import { FocusNodeCard } from "@/components/focus/focus-node-card";
import { FocusDetailsModal } from "@/components/focus/focus-details-modal";
import { FocusSecret } from "@/components/focus/focus-secret";
import { useContent } from "@/components/i18n/locale-provider";

/**
 * "AI at the core of robotics": an AI chip in the middle, a ring around it,
 * and the four focus areas on the ring (desktop). On smaller screens the
 * chip sits above a grid of the same cards.
 */
export const Focus: FC = () => {
  const { focusAreas, ui } = useContent();
  const [active, setActive] = useState<number | null>(null);
  const [coreHot, setCoreHot] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  // Give focus back to the card that opened the deep dive.
  const opener = useRef<HTMLElement | null>(null);

  const openDetails = useCallback((index: number) => {
    opener.current = document.activeElement as HTMLElement | null;
    setOpen(index);
  }, []);
  const closeDetails = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);

  return (
    <section id="focus" className="c-space section-spacing relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[36rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal/15 blur-[160px]" />
      </div>

      <motion.header
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-aqua md:text-sm">
          <span className="h-px w-10 bg-aqua/50" />
          {ui.focus.eyebrow}
          <span className="h-px w-10 bg-aqua/50" />
        </p>
        <h2 className="text-heading mt-4">
          <span className="text-gradient">{ui.focus.title.accent}</span> {ui.focus.title.lead}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-neutral-400 md:text-lg">
          {ui.focus.intro}
        </p>
      </motion.header>

      <div className="relative mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2 lg:mt-4 lg:mb-14 lg:block lg:aspect-[16/10]">
        <div className="hidden lg:block">
          <FocusOrbit count={focusAreas.length} active={active} coreHot={coreHot} />
        </div>

        <div
          onMouseEnter={() => setCoreHot(true)}
          onMouseLeave={() => setCoreHot(false)}
          className="relative z-10 mx-auto mb-4 w-44 md:col-span-2 lg:absolute lg:left-1/2 lg:top-[56%] lg:mb-0 lg:w-[23%] lg:-translate-x-1/2 lg:-translate-y-1/2"
        >
          <FocusCore hot={coreHot} />
        </div>

        {focusAreas.map((area, index) => (
          <FocusNodeCard
            key={area.id}
            area={area}
            index={index}
            active={active === index}
            onActive={setActive}
            onOpen={openDetails}
          />
        ))}
      </div>

      <FocusSecret />

      {open !== null && (
        <FocusDetailsModal area={focusAreas[open]} onClose={closeDetails} />
      )}
    </section>
  );
};
