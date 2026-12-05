"use client";

import { useEffect, useState, type FC } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "motion/react";
import { type ProjectMedia as Media } from "@/types/portfolio-types";
import { useContent } from "@/components/i18n/locale-provider";

/**
 * Full-screen view of one project image. Click anywhere or press Escape to
 * close. Escape is caught first so it closes only the image, not the case
 * study underneath (which also listens for Escape on window).
 */
const Lightbox: FC<{ media: Media; onClose: () => void }> = ({
  media,
  onClose,
}) => {
  const { ui } = useContent();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopImmediatePropagation();
      onClose();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={media.alt}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex cursor-zoom-out flex-col items-center justify-center gap-3 bg-black/90 p-4 backdrop-blur-sm md:p-10"
    >
      <button
        onClick={onClose}
        aria-label={ui.projects.close}
        autoFocus
        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 transition-colors hover:bg-white/20"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/close.svg" className="h-5 w-5" alt="" />
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={media.src}
        alt={media.alt}
        className="max-h-[85vh] max-w-full rounded-lg object-contain"
      />
      {media.caption && (
        <p className="max-w-3xl text-center text-sm leading-relaxed text-neutral-300">
          {media.caption}
        </p>
      )}
    </div>,
    document.body
  );
};

/** A case-study image that opens full size when clicked. */
const ZoomableImage: FC<{ media: Media; className: string }> = ({
  media,
  className,
}) => {
  const { ui } = useContent();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${ui.projects.enlarge}: ${media.alt}`}
        className="group block h-full w-full cursor-zoom-in"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.src}
          alt=""
          loading="lazy"
          decoding="async"
          className={`${className} transition-transform duration-300 group-hover:scale-[1.02]`}
        />
      </button>
      {open && <Lightbox media={media} onClose={() => setOpen(false)} />}
    </>
  );
};

interface ProjectMediaProps {
  media: Media;
  /** "preview": silent loop in the showcase. "full": with controls. */
  mode: "preview" | "full";
  /** In the showcase, only panels near the active one load media. */
  load?: boolean;
  className?: string;
}

/**
 * Renders a project image or video. Videos never autoplay for visitors who
 * ask for reduced motion; they get the poster (preview) or controls (full).
 */
export const ProjectMedia: FC<ProjectMediaProps> = ({
  media,
  mode,
  load = true,
  className = "",
}) => {
  const reduceMotion = useReducedMotion();
  const fit = `h-full w-full object-contain ${className}`;

  if (!load) return null;

  if (media.type === "image") {
    if (mode === "full") return <ZoomableImage media={media} className={fit} />;
    return (
      // Plain <img>: project media has mixed aspect ratios and is shown
      // with object-contain, so next/image's fixed boxes don't help here.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        className={fit}
      />
    );
  }

  if (mode === "preview" && reduceMotion) {
    return media.poster ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={media.poster}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        className={fit}
      />
    ) : null;
  }

  return (
    <video
      src={media.src}
      poster={media.poster}
      aria-label={media.alt}
      className={fit}
      muted
      loop
      playsInline
      autoPlay={!reduceMotion}
      controls={mode === "full"}
      preload={mode === "full" ? "metadata" : "auto"}
    />
  );
};

export const MediaCaption: FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="mt-2 text-xs leading-relaxed text-neutral-400">{text}</p>
  ) : null;
