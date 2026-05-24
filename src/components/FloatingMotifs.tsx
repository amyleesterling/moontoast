"use client";

import { motion, useReducedMotion } from "framer-motion";

const motifs = [
  {
    className:
      "left-[6%] top-40 h-28 w-28 rounded-full bg-moon/18 blur-sm md:h-40 md:w-40",
    duration: 11,
    y: [0, -16, 0],
  },
  {
    className:
      "right-[8%] top-64 h-16 w-24 rounded-full border border-midnight/10 bg-white/40",
    duration: 13,
    y: [0, 14, 0],
  },
  {
    className:
      "left-[12%] top-[42rem] h-3 w-24 rounded-full bg-softblue/60 blur-[1px]",
    duration: 9,
    x: [0, 10, 0],
  },
  {
    className:
      "right-[18%] top-[58rem] h-32 w-32 rounded-full bg-rose/16 blur-lg",
    duration: 15,
    y: [0, -20, 0],
  },
];

export function FloatingMotifs() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute left-[8%] top-28 h-24 w-24 rounded-t-full bg-moon/60 opacity-60 blur-[2px]" />
      <div className="wind-line left-[10%] top-56 w-24 -rotate-6" />
      <div className="wind-line right-[11%] top-[28rem] w-32 rotate-6" />
      <div className="wind-line left-[14%] top-[66rem] w-20 rotate-3" />
      {motifs.map((motif) => (
        <motion.div
          key={motif.className}
          animate={
            reduceMotion
              ? undefined
              : {
                  x: motif.x,
                  y: motif.y,
                }
          }
          transition={{
            duration: motif.duration,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className={`absolute ${motif.className}`}
        />
      ))}
    </div>
  );
}
