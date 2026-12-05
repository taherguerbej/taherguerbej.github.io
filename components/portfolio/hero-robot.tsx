"use client";

import { useEffect, useRef, type FC } from "react";

/** Eye centre in the SVG's viewBox, and how far the eyes may move inside the visor. */
const EYE_CENTER = { x: 120, y: 134 };
const EYE_RANGE = { x: 16, y: 9 };

/** Top of the waving hand in the viewBox (of 340): the robot shows this much above the edge. */
const VISIBLE_FRACTION = (340 - 52) / 340;
const MAX_HEIGHT = 304; // 19rem
const MIN_HEIGHT = 120; // smaller than this, the robot is hidden
const GAP = 28; // space kept under the hero buttons

/**
 * Friendly robot in the bottom-left corner of the hero, in the same style
 * as the background robot (rounded-square head, black face screen, blue arc
 * eyes, ear pods with glowing rings). It rises from
 * below the screen edge, waves, then sinks back out of sight, on a loop
 * (keyframes in app/globals.css), and its eyes follow the cursor. With
 * reduced motion it stays still, peeking in. Decorative only, so hidden
 * from assistive technology. Hidden below md; above that it sizes itself
 * to the space between the hero buttons and the bottom of the hero, and
 * hides when that space is too small.
 */
export const HeroRobot: FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Fit the robot under the hero buttons.
  useEffect(() => {
    const wrap = wrapRef.current;
    const section = wrap?.parentElement;
    const actions = section?.querySelector<HTMLElement>("[data-hero-actions]");
    if (!wrap || !section || !actions) return;

    const fit = () => {
      const space = section.getBoundingClientRect().bottom - actions.getBoundingClientRect().bottom - GAP;
      const height = Math.min(MAX_HEIGHT, space / VISIBLE_FRACTION);
      if (height < MIN_HEIGHT) {
        wrap.style.display = "none";
      } else {
        wrap.style.display = "";
        wrap.style.setProperty("--robot-h", `${Math.round(height)}px`);
      }
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(section);
    observer.observe(actions);
    window.addEventListener("resize", fit);
    // The buttons slide in (reveal animation) and web fonts can move them.
    actions.addEventListener("animationend", fit);
    void document.fonts?.ready.then(fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
      actions.removeEventListener("animationend", fit);
    };
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;

    const update = () => {
      frame = 0;
      if (!pointer) return;
      const box = svg.getBoundingClientRect();
      if (box.width === 0) return;
      const scale = box.width / 260;
      const dx = pointer.x - (box.left + EYE_CENTER.x * scale);
      const dy = pointer.y - (box.top + EYE_CENTER.y * scale);
      const dist = Math.hypot(dx, dy) || 1;
      // Full deflection once the cursor is ~300 px away; gentler when close.
      const reach = Math.min(1, dist / 300);
      svg.style.setProperty("--eye-x", `${((dx / dist) * EYE_RANGE.x * reach).toFixed(2)}px`);
      svg.style.setProperty("--eye-y", `${((dy / dist) * EYE_RANGE.y * reach).toFixed(2)}px`);
    };

    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Scrolling moves the robot under a still cursor, so re-aim then too.
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
  <div
    ref={wrapRef}
    aria-hidden
    className="hero-robot pointer-events-none absolute bottom-0 left-[3%] z-[1] hidden aspect-[260/340] md:block"
  >
    <svg ref={svgRef} viewBox="0 0 260 340" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id="hero-robot-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#e9edf6" />
          <stop offset="1" stopColor="#aab4cc" />
        </linearGradient>
        <linearGradient id="hero-robot-joint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a4257" />
          <stop offset="1" stopColor="#161b29" />
        </linearGradient>
        <linearGradient id="hero-robot-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0f1c" />
          <stop offset="1" stopColor="#020309" />
        </linearGradient>
        <radialGradient id="hero-robot-glow">
          <stop offset="0" stopColor="#3b82f6" stopOpacity="0.32" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
        <filter id="hero-robot-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
      </defs>

      {/* soft glow behind the robot */}
      <ellipse cx="124" cy="220" rx="128" ry="125" fill="url(#hero-robot-glow)" />

      {/* lowered left arm (viewer's left), running off the bottom edge */}
      <line x1="64" y1="236" x2="52" y2="360" stroke="url(#hero-robot-shell)" strokeWidth="25" strokeLinecap="round" />

      {/* torso */}
      <rect x="74" y="210" width="92" height="150" rx="38" fill="url(#hero-robot-shell)" />
      <ellipse cx="120" cy="213" rx="26" ry="8" fill="url(#hero-robot-joint)" />
      <path d="M86 236 Q90 222 104 218" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9" />

      {/* shoulder joints */}
      <circle cx="66" cy="228" r="15" fill="url(#hero-robot-joint)" />
      <circle cx="176" cy="226" r="15" fill="url(#hero-robot-joint)" />

      {/* waving right arm (viewer's right) */}
      <g className="hero-robot-upper">
        <line x1="178" y1="222" x2="212" y2="164" stroke="url(#hero-robot-shell)" strokeWidth="22" strokeLinecap="round" />
        <g className="hero-robot-forearm">
          <line x1="214" y1="162" x2="224" y2="106" stroke="url(#hero-robot-shell)" strokeWidth="19" strokeLinecap="round" />
          <circle cx="214" cy="162" r="11" fill="url(#hero-robot-joint)" />
          <circle cx="224" cy="104" r="8" fill="url(#hero-robot-joint)" />
          {/* hand: rounded mitt with fingers */}
          <g stroke="url(#hero-robot-shell)" strokeLinecap="round" strokeWidth="8">
            <line x1="216" y1="82" x2="212" y2="64" />
            <line x1="224" y1="80" x2="224" y2="59" />
            <line x1="232" y1="80" x2="235" y2="61" />
            <line x1="239" y1="85" x2="244" y2="70" />
            <line x1="214" y1="96" x2="203" y2="88" />
          </g>
          <rect x="210" y="78" width="32" height="26" rx="12" fill="url(#hero-robot-shell)" />
        </g>
      </g>

      {/* head */}
      <g className="hero-robot-head">
        <rect x="108" y="178" width="24" height="36" rx="7" fill="url(#hero-robot-joint)" />
        {/* wide, rounded-square shell */}
        <rect x="44" y="72" width="152" height="118" rx="46" fill="url(#hero-robot-shell)" />
        <path d="M78 80 Q120 70 162 80" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* face screen with a light rim */}
        <rect x="57" y="85" width="126" height="92" rx="32" fill="#c5cde0" />
        <rect x="61" y="89" width="118" height="84" rx="29" fill="url(#hero-robot-screen)" />
        <path d="M74 98 Q82 92 96 92" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* outer group follows the cursor; inner group blinks */}
        <g className="hero-robot-gaze">
          <g className="hero-robot-eyes" fill="none" strokeLinecap="round">
            <g stroke="#3b82f6" strokeWidth="11" filter="url(#hero-robot-blur)" opacity="0.9">
              <path d="M90 140 A13 13 0 0 1 116 140" />
              <path d="M124 140 A13 13 0 0 1 150 140" />
            </g>
            <g stroke="#93c5fd" strokeWidth="6">
              <path d="M90 140 A13 13 0 0 1 116 140" />
              <path d="M124 140 A13 13 0 0 1 150 140" />
            </g>
          </g>
        </g>
        {/* ear pods with glowing rings */}
        {[44, 196].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="134" r="25" fill="url(#hero-robot-shell)" />
            <circle cx={cx} cy="134" r="17" fill="url(#hero-robot-joint)" />
            <circle cx={cx} cy="134" r="14" fill="none" stroke="#3b82f6" strokeWidth="5" filter="url(#hero-robot-blur)" />
            <circle cx={cx} cy="134" r="14" fill="none" stroke="#93c5fd" strokeWidth="2.5" />
            <circle cx={cx} cy="134" r="4" fill="#93c5fd" />
          </g>
        ))}
      </g>
    </svg>
  </div>
  );
};
