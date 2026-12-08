"use client";

import { type CSSProperties, type FC } from "react";
import { FlipWords } from "@/components/portfolio/flip-words";
import { useContent } from "@/components/i18n/locale-provider";
import { HERO_NAME, MY_SOCIALS } from "@/constants/portfolio-constants";

const delay = (seconds: number): CSSProperties => ({
  animationDelay: `calc(var(--intro-delay) + ${seconds}s)`,
});

const AvailabilityBadge: FC<{ compact?: boolean }> = ({ compact }) => {
  const { hero } = useContent();
  return (
  <div
    className={`flex flex-col gap-2 ${
      compact ? "items-center self-center" : "items-start self-start mb-6"
    }`}
  >
  <div
    className={`reveal inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md ${
      compact ? "px-3 py-1.5" : "px-4 py-2"
    }`}
    style={delay(0.05)}
  >
    <span className="relative flex h-2 w-2">
      <span className="absolute inset-0 rounded-full bg-mint animate-ping opacity-75" />
      <span className="relative rounded-full bg-mint h-2 w-2" />
    </span>
    <span
      className={`${
        compact ? "text-[10px] text-neutral-300" : "text-sm text-neutral-200"
      } tracking-[0.25em] uppercase`}
    >
      {hero.availability}
    </span>
  </div>
  {/* Second line under the pill, lined up with its text on desktop. */}
  <span
    className={`reveal inline-flex items-center gap-1.5 ${
      compact ? "text-[10px]" : "pl-3.5 text-xs"
    } font-medium tracking-[0.25em] uppercase text-neutral-100`}
    style={delay(0.08)}
  >
    {/* Globe, under the badge's green dot. */}
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-3 w-3 shrink-0 text-mint"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
    </svg>
    {hero.relocation}
  </span>
  </div>
  );
};

/** Round icon buttons on desktop, labelled buttons on phones. */
const SocialButtons: FC<{ full?: boolean }> = ({ full }) => (
  <>
    {MY_SOCIALS.map((social) => (
      <a
        key={social.name}
        href={social.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.name}
        title={social.name}
        className={`btn-ghost ${full ? "w-full" : "!h-12 !w-12 !px-0"}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={social.icon} alt="" className="h-4 w-4" />
        {full && <span>{social.name}</span>}
      </a>
    ))}
  </>
);

export const HeroText: FC = () => {
  const { locale, hero, cv, ui } = useContent();
  return (
    <div className="z-10 mt-24 text-center md:mt-32 md:text-left max-w-4xl">
      <div className="flex-col hidden md:flex c-space">
        <AvailabilityBadge />

        <h1
          className={`reveal text-6xl lg:text-7xl font-black tracking-tight text-white`}
          style={delay(0.12)}
        >
          {HERO_NAME}
        </h1>

        <p
          className={`reveal text-2xl xl:text-3xl font-semibold mt-3 text-gradient leading-tight`}
          style={delay(0.19)}
        >
          {hero.role}
        </p>

        <div className="reveal mt-6" style={delay(0.26)}>
          {/* Fit the longest phrase in each language beside the portrait. */}
          <FlipWords
            words={hero.flipWords}
            className={`font-black text-white/90 ${
              locale === "fr"
                ? "whitespace-nowrap text-[clamp(2rem,4vw,3.75rem)]"
                : "whitespace-nowrap text-[clamp(3rem,4.8vw,4.5rem)]"
            }`}
          />
        </div>

        <p
          className="reveal mt-4 max-w-xl text-lg lg:text-xl text-neutral-300"
          style={delay(0.33)}
        >
          {hero.tagline}
        </p>

        <div data-hero-actions className="reveal flex flex-wrap gap-3 mt-10" style={delay(0.4)}>
          <a href="#work" className="btn-primary">
            <span>{ui.viewProjects}</span>
            <span aria-hidden>→</span>
          </a>
          <a href={cv.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <span>{ui.downloadCv}</span>
            <span aria-hidden>↗</span>
          </a>
          <SocialButtons />
        </div>
      </div>

      <div className="flex flex-col space-y-5 md:hidden px-4">
        <AvailabilityBadge compact />

        <h1
          className={`reveal text-5xl font-black tracking-tight text-white`}
          style={delay(0.12)}
        >
          {HERO_NAME}
        </h1>

        <p
          className={`reveal text-xl font-semibold text-gradient ${
            locale === "fr" ? "" : "text-balance"
          }`}
          style={delay(0.19)}
        >
          {hero.role}
        </p>

        <div className="reveal" style={delay(0.26)}>
          <FlipWords
            words={hero.flipWords}
            className={`font-black text-white/90 ${
              locale === "fr"
                ? "whitespace-nowrap text-center text-[clamp(1.25rem,6.8vw,3rem)]"
                : // Centred like the rest of the phone layout: the grid is as
                  // wide as the longest keyword, so shorter ones sat left.
                  "whitespace-nowrap text-center text-[clamp(1.5rem,8.2vw,3rem)]"
            }`}
          />
        </div>

        <p
          className="reveal text-base text-neutral-300"
          style={delay(0.33)}
        >
          {hero.tagline}
        </p>

        <div
          className="reveal flex flex-col gap-3 mt-2 items-center"
          style={delay(0.4)}
        >
          <a href="#work" className="btn-primary w-full">
            <span>{ui.viewProjects}</span>
            <span aria-hidden>→</span>
          </a>
          <a
            href={cv.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost w-full"
          >
            <span>{ui.downloadCv}</span>
            <span aria-hidden>↗</span>
          </a>
          <div className="grid w-full grid-cols-2 gap-3">
            <SocialButtons full />
          </div>
        </div>
      </div>
    </div>
  );
};
