import { type FC } from "react";
import { TECH_LOGOS } from "@/constants/logo-constants";
import { SIMPLE_ICONS } from "@/constants/simple-icons";

/** Small logo for a skill name, or nothing if the skill has none. Decorative:
 *  the skill name is always written next to it. */
export const TechLogo: FC<{ name: string; className?: string }> = ({
  name,
  className = "h-4 w-4",
}) => {
  const logo = TECH_LOGOS[name];
  if (!logo) return null;
  if (logo.kind === "icon") {
    const { path, color } = SIMPLE_ICONS[logo.slug];
    return (
      <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 ${className}`} fill={color}>
        <path d={path} />
      </svg>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logo.src} alt="" aria-hidden className={`shrink-0 object-contain ${className}`} />
  );
};
