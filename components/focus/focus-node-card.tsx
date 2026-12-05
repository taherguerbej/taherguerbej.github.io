"use client";

import { type FC } from "react";
import { motion } from "motion/react";
import { useContent } from "@/components/i18n/locale-provider";
import { FOCUS_ORBIT, focusNodePoint } from "@/constants/focus-constants";
import { type FocusNodeCardProps } from "@/types/focus-types";

/** Where each card sits around the orbit on desktop (TL, TR, BL, BR). The
 *  top cards grow upward from just above their node, the bottom cards grow
 *  downward from just below it, so they never cover the chip. */
const CARD_PLACE = [
  "lg:absolute lg:left-0 lg:bottom-[52%] lg:w-[30%] lg:min-h-[18.5rem] lg:pr-12",
  "lg:absolute lg:right-0 lg:bottom-[52%] lg:w-[30%] lg:min-h-[18.5rem] lg:pl-12",
  "lg:absolute lg:left-0 lg:top-[64%] lg:w-[30%] lg:min-h-[18.5rem] lg:pr-12",
  "lg:absolute lg:right-0 lg:top-[64%] lg:w-[30%] lg:min-h-[18.5rem] lg:pl-12",
];

const Icon: FC<{ path: string; className: string }> = ({ path, className }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden
  >
    <path d={path} />
  </svg>
);

/**
 * One focus area: a glass card in a corner of the orbit, and (desktop) its
 * round icon node sitting on the ring. Hovering or focusing the card lights
 * the node and its circuit trace; clicking it opens the deep dive. The whole
 * card is one button (stretched over the content).
 */
export const FocusNodeCard: FC<FocusNodeCardProps> = ({
  area,
  index,
  active,
  onActive,
  onOpen,
}) => {
  const { ui } = useContent();
  const node = focusNodePoint(index);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay: 0.15 + index * 0.1, ease: "easeOut" }}
        onMouseEnter={() => onActive(index)}
        onMouseLeave={() => onActive(null)}
        onFocus={() => onActive(index)}
        onBlur={() => onActive(null)}
        className={`group relative z-10 cursor-pointer rounded-3xl border bg-[#060c24]/80 p-6 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
          active
            ? "border-aqua/60 shadow-[0_0_40px_rgba(34,211,238,0.25)]"
            : "border-aqua/20 shadow-[0_0_24px_rgba(34,211,238,0.08)]"
        } ${CARD_PLACE[index]}`}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-aqua/40 text-aqua lg:hidden">
            <Icon path={area.icon} className="h-5 w-5" />
          </span>
          <h3 className="text-xl font-bold text-white md:text-2xl">{area.title}</h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-neutral-300">{area.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {area.keywords.map((keyword) => (
            <li
              key={keyword}
              className="rounded-full border border-aqua/25 bg-aqua/[0.07] px-3 py-1 text-xs font-medium text-white/90"
            >
              {keyword}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-end justify-between gap-3">
          <p className="text-[11px] text-neutral-500">
            <span className="uppercase tracking-[0.25em] text-aqua/60">{ui.focus.appliedIn}</span>{" "}
            {area.appliedIn.join(" · ")}
          </p>
          <span
            aria-hidden
            className="shrink-0 rounded-full border border-aqua/40 px-3 py-1 text-xs font-semibold text-aqua transition-colors group-hover:border-aqua group-hover:bg-aqua/10"
          >
            {ui.focus.explore} →
          </span>
        </div>
        <button
          type="button"
          onClick={() => onOpen(index)}
          aria-label={`${ui.focus.explore}: ${area.title}`}
          aria-haspopup="dialog"
          className="absolute inset-0 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
        />
      </motion.article>

      {/* node on the ring (desktop) */}
      <div
        aria-hidden
        className="pointer-events-none absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
        style={{
          left: `${(node.x / FOCUS_ORBIT.width) * 100}%`,
          top: `${(node.y / FOCUS_ORBIT.height) * 100}%`,
          width: "7.5%",
        }}
      >
        <div
          className={`flex aspect-square w-full items-center justify-center rounded-full border-2 bg-[#050a1f] text-aqua transition-[box-shadow,border-color,transform] duration-300 ${
            active
              ? "scale-110 border-aqua shadow-[0_0_40px_rgba(34,211,238,0.7)]"
              : "border-aqua/70 shadow-[0_0_24px_rgba(34,211,238,0.4)]"
          }`}
        >
          <Icon path={area.icon} className="h-1/2 w-1/2" />
        </div>
      </div>
    </>
  );
};
