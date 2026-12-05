import { type FC } from "react";
import { FOCUS_ORBIT, focusNodePoint } from "@/constants/focus-constants";

const { width, height, cx, cy, rx, ry } = FOCUS_ORBIT;

/** Full ellipse as a path, for the satellites' animateMotion. */
const ELLIPSE_PATH = `M ${cx - rx} ${cy} a ${rx} ${ry} 0 1 0 ${2 * rx} 0 a ${rx} ${ry} 0 1 0 ${-2 * rx} 0`;

/** Satellites travelling along the ring, spread evenly. */
const SATELLITES = [0, 1, 2, 3];
const ORBIT_SECONDS = 22;

/** Circuit trace from the chip to a node: out sideways, then up or down. */
const tracePath = (index: number) => {
  const node = focusNodePoint(index);
  const side = Math.sign(node.x - cx);
  const startX = cx + side * 120;
  const startY = cy + (node.y < cy ? -40 : 40);
  const bendX = cx + side * 190;
  return `M ${startX} ${startY} H ${bendX} L ${node.x - side * 40} ${node.y}`;
};

/**
 * Tilted ring around the AI chip (desktop only): a glowing ellipse, a
 * slower dashed outer ring, satellites moving along it, and one circuit
 * trace from the chip to each focus node. The active node's trace lights up.
 */
export const FocusOrbit: FC<{ count: number; active: number | null; coreHot: boolean }> = ({
  count,
  active,
  coreHot,
}) => (
  <svg
    aria-hidden
    viewBox={`0 0 ${width} ${height}`}
    className="pointer-events-none absolute inset-0 h-full w-full"
  >
    <defs>
      <filter id="focus-orbit-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <radialGradient id="focus-orbit-floor">
        <stop offset="0" stopColor="#22d3ee" stopOpacity="0.14" />
        <stop offset="0.7" stopColor="#3b5bff" stopOpacity="0.05" />
        <stop offset="1" stopColor="#3b5bff" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* soft floor inside the ring */}
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#focus-orbit-floor)" />

    {/* outer dashed ring, drifting */}
    <ellipse
      className="focus-orbit-dash"
      cx={cx}
      cy={cy}
      rx={rx + 46}
      ry={ry + 30}
      fill="none"
      stroke="#8b7cf6"
      strokeOpacity="0.35"
      strokeWidth="1.5"
      strokeDasharray="4 14"
    />
    {/* inner faint ring */}
    <ellipse cx={cx} cy={cy} rx={rx - 70} ry={ry - 46} fill="none" stroke="#22d3ee" strokeOpacity="0.12" strokeWidth="1" />

    {/* main ring */}
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry}
      fill="none"
      stroke="#22d3ee"
      strokeOpacity={coreHot ? 1 : 0.85}
      strokeWidth={coreHot ? 4.5 : 3}
      filter="url(#focus-orbit-glow)"
      className="transition-[stroke-width,stroke-opacity] duration-500"
    />

    {/* circuit traces chip → node */}
    {Array.from({ length: count }, (_, index) => {
      const lit = coreHot || active === index;
      return (
      <path
        key={index}
        d={tracePath(index)}
        fill="none"
        stroke="#22d3ee"
        strokeWidth={lit ? 2.5 : 1.5}
        strokeOpacity={lit ? 0.95 : 0.35}
        strokeDasharray="6 8"
        className="focus-orbit-trace transition-[stroke-opacity,stroke-width] duration-300"
        filter={lit ? "url(#focus-orbit-glow)" : undefined}
      />
      );
    })}

    {/* satellites */}
    <g className="focus-orbit-satellites">
      {SATELLITES.map((index) => (
        <circle key={index} r="7" fill="#cffafe" filter="url(#focus-orbit-glow)">
          <animateMotion
            dur={`${ORBIT_SECONDS}s`}
            begin={`${(-ORBIT_SECONDS * index) / SATELLITES.length}s`}
            repeatCount="indefinite"
            path={ELLIPSE_PATH}
          />
        </circle>
      ))}
    </g>
  </svg>
);
