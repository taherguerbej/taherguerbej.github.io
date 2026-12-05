"use client";

import { useEffect, useRef, useState, type FC } from "react";
import { useScroll, useTransform, motion, useInView } from "motion/react";
import { type Experience, type TimelineProps } from "@/types/portfolio-types";

/** Organisation logo on a white tile, or its initials when there is none. */
const OrgLogo: FC<{ item: Experience; className?: string }> = ({ item, className = "" }) =>
  item.logo ? (
    <span className={`flex h-14 min-w-14 w-fit shrink-0 items-center justify-center self-start rounded-xl bg-white p-1.5 shadow-lg shadow-aqua/10 ${className}`}>
      {/* Wide logos (Watts) widen the tile instead of shrinking. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.logo.src} alt={item.logo.alt} className="h-full w-auto max-w-[9rem] object-contain" />
    </span>
  ) : (
    <span
      aria-hidden
      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-base font-bold text-white/80 ${className}`}
    >
      {item.job
        .split("·")[0]
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0])
        .join("")}
    </span>
  );

/** Organisation name, linked to its official site when there is one. */
const OrgName: FC<{ item: Experience }> = ({ item }) =>
  item.url ? (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-white/20 underline-offset-4 transition-colors hover:text-aqua hover:decoration-aqua"
    >
      {item.job}
    </a>
  ) : (
    <>{item.job}</>
  );

const TimelineItem: FC<{ item: Experience; index: number }> = ({
  item,
  index,
}) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const inView = useInView(itemRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.05, ease: "easeOut" }}
      className="flex justify-start pt-10 md:pt-40 md:gap-10"
    >
      <div className="sticky z-40 flex flex-col items-center self-start max-w-xs md:flex-row top-40 lg:max-w-sm md:w-full">
        <div className="absolute flex items-center justify-center w-10 h-10 rounded-full -left-[15px] bg-midnight">
          <motion.div
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.05 + 0.2 }}
            className="w-4 h-4 p-2 border rounded-full bg-gradient-to-br from-aqua to-royal border-white/20 shadow-lg shadow-aqua/30"
          />
        </div>
        <div className="flex-col hidden gap-2 text-xl font-bold md:flex md:pl-20 md:text-4xl text-neutral-300">
          <OrgLogo item={item} className="mb-2" />
          <h3 className="text-gradient">{item.date}</h3>
          <h3 className="text-xl md:text-2xl text-white">{item.title}</h3>
          <h3 className="text-base md:text-lg font-medium text-neutral-500"><OrgName item={item} /></h3>
        </div>
      </div>
      <div className="relative w-full pl-20 pr-4 md:pl-4">
        <div className="block mb-4 text-2xl font-bold text-left text-neutral-300 md:hidden">
          <OrgLogo item={item} className="mb-3 !h-11 !min-w-11" />
          <h3 className="text-gradient text-base mb-1">{item.date}</h3>
          <h3 className="text-xl">{item.title}</h3>
          <h3 className="text-base text-neutral-500"><OrgName item={item} /></h3>
        </div>
        <div className="space-y-3">
          {item.contents.map((content, contentIndex) => (
            <motion.p
              key={contentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.05 + 0.25 + contentIndex * 0.08,
              }}
              className="font-normal text-neutral-400 flex gap-3"
            >
              <span className="mt-2 h-1 w-1 rounded-full bg-aqua flex-shrink-0" />
              <span>{content}</span>
            </motion.p>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const Timeline: FC<TimelineProps> = ({ id, eyebrow, title, data }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <section
      id={id}
      className="c-space section-spacing relative overflow-hidden"
      ref={containerRef}
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/4 h-72 w-72 rounded-full bg-aqua/10 blur-[140px]" />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="text-eyebrow"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="text-heading mt-3 max-w-3xl"
      >
        {title}
      </motion.h2>

      <div ref={ref} className="relative pb-20 mt-8">
        {data.map((item, index) => (
          <TimelineItem key={index} item={item} index={index} />
        ))}
        <div
          style={{ height: `${height}px` }}
          className="absolute md:left-1 left-1 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-700 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-aqua via-royal/50 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </section>
  );
};
