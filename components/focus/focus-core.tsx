import { type FC } from "react";

/** Layers that give the chip and its die some thickness (translateZ, px). */
const SUBSTRATE_LAYERS = [0, 2, 4, 6];
const DIE_LAYERS = [8, 11, 14, 17, 20];

/**
 * The "AI · GPU" chip at the centre of the Focus orbit: flat squares in a
 * CSS 3D scene, tilted to an isometric view. Stacked layers fake the
 * thickness; the top face carries the label.
 */
export const FocusCore: FC<{ hot: boolean }> = ({ hot }) => (
  <div aria-hidden className="relative aspect-square [perspective:1400px]">
    {/* glow under the chip; much stronger while the cursor is on it */}
    <div
      className={`focus-core-glow absolute rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.38),rgba(59,91,255,0.12)_55%,transparent)] blur-xl transition-[inset,filter] duration-500 ${
        hot ? "inset-[-45%] brightness-[1.8]" : "inset-[-25%]"
      }`}
    />

    <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(57deg)_rotateZ(45deg)]">
      {/* pins around the package */}
      <div
        className={`absolute inset-[3%] rounded-[9%] border-[7px] border-dashed transition-[border-color,box-shadow] duration-500 ${
          hot
            ? "border-cyan-200 shadow-[0_0_60px_rgba(34,211,238,0.95)]"
            : "border-aqua/70 shadow-[0_0_28px_rgba(34,211,238,0.55)]"
        }`}
      />

      {/* package substrate */}
      {SUBSTRATE_LAYERS.map((z, index) => (
        <div
          key={z}
          className={`absolute inset-[9%] rounded-[8%] border ${
            index === SUBSTRATE_LAYERS.length - 1
              ? "border-aqua/50 bg-gradient-to-br from-[#1d2d5c] to-[#0a1230] shadow-[0_0_50px_rgba(34,211,238,0.35)]"
              : "border-aqua/20 bg-[#0a1433]"
          }`}
          style={{ transform: `translateZ(${z}px)` }}
        />
      ))}

      {/* circuit traces on the substrate */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-[9%] h-[82%] w-[82%]"
        style={{ transform: "translateZ(7px)" }}
      >
        <g stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="0.6" fill="none">
          {[18, 30, 42, 58, 70, 82].map((p) => (
            <g key={p}>
              <path d={`M${p} 6 V20`} />
              <path d={`M${p} 94 V80`} />
              <path d={`M6 ${p} H20`} />
              <path d={`M94 ${p} H80`} />
            </g>
          ))}
        </g>
      </svg>

      {/* die */}
      {DIE_LAYERS.map((z, index) =>
        index === DIE_LAYERS.length - 1 ? (
          <div
            key={z}
            className={`absolute inset-[25%] flex flex-col items-center justify-center rounded-[7%] border bg-gradient-to-br from-[#13214a] to-[#050a1f] transition-[border-color,box-shadow] duration-500 ${
              hot
                ? "border-cyan-200 shadow-[0_0_90px_rgba(34,211,238,0.9),inset_0_0_40px_rgba(34,211,238,0.45)]"
                : "border-aqua/70 shadow-[0_0_40px_rgba(34,211,238,0.5),inset_0_0_24px_rgba(34,211,238,0.18)]"
            }`}
            style={{ transform: `translateZ(${z}px)` }}
          >
            <span
              className={`text-gradient text-[clamp(2.2rem,4.2vw,4rem)] font-extrabold leading-none tracking-tight transition-[filter] duration-500 ${
                hot ? "drop-shadow-[0_0_14px_rgba(165,243,252,0.9)]" : ""
              }`}
            >
              AI
            </span>
            <span className="mt-1 text-[clamp(0.55rem,0.8vw,0.75rem)] font-semibold tracking-[0.45em] text-aqua/80">
              GPU
            </span>
          </div>
        ) : (
          <div
            key={z}
            className="absolute inset-[25%] rounded-[7%] border border-aqua/30 bg-[#0b1636]"
            style={{ transform: `translateZ(${z}px)` }}
          />
        )
      )}
    </div>
  </div>
);
