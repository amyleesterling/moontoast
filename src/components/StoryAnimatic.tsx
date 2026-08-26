"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import {
  bearTeaserDuration,
  bearTeaserFrames,
} from "@/content/bear-teaser";

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

export function StoryAnimatic() {
  const reduceMotion = useReducedMotion();
  const [frameIndex, setFrameIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frame = bearTeaserFrames[frameIndex];

  const elapsed = useMemo(
    () =>
      bearTeaserFrames
        .slice(0, frameIndex)
        .reduce((total, item) => total + item.duration, 0),
    [frameIndex],
  );

  useEffect(() => {
    if (!playing || reduceMotion) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (frameIndex === bearTeaserFrames.length - 1) {
        setPlaying(false);
        return;
      }

      setFrameIndex((current) => current + 1);
    }, frame.duration * 1000);

    return () => window.clearTimeout(timer);
  }, [frame.duration, frameIndex, playing, reduceMotion]);

  function restart() {
    setFrameIndex(0);
    setPlaying(!reduceMotion);
  }

  function togglePlayback() {
    if (!playing && frameIndex === bearTeaserFrames.length - 1) {
      restart();
      return;
    }

    setPlaying((current) => !current);
  }

  return (
    <div className="relative overflow-hidden rounded-[1.6rem] bg-[#172234] text-white">
      <div className="relative aspect-video overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={frame.id}
            initial={reduceMotion ? false : { opacity: 0, scale: 1.035 }}
            animate={{ opacity: 1, scale: playing && !reduceMotion ? 1.01 : 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <Image
              src={frame.image}
              alt={frame.alt}
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
              priority={frameIndex === 0}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,25,0.04)_48%,rgba(8,14,25,0.86)_100%)]" />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-4 md:p-6">
          <div className="flex items-center gap-2 rounded-full border border-white/18 bg-[#101827]/62 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur-md">
            <Sparkles size={14} className="text-moon" />
            Creative animatic
          </div>
          <span className="rounded-full border border-white/18 bg-[#101827]/62 px-3 py-1.5 text-xs tabular-nums text-white/80 backdrop-blur-md">
            {formatTime(elapsed)} / {formatTime(bearTeaserDuration)}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-moon">
            {String(frameIndex + 1).padStart(2, "0")} · {frame.beat}
          </p>
          <p className="mt-2 max-w-3xl font-story text-2xl leading-tight text-white md:text-4xl">
            {frame.caption}
          </p>
        </div>
      </div>

      <div className="grid gap-4 border-t border-white/10 bg-[#101827] p-4 md:grid-cols-[auto_1fr_auto] md:items-center md:px-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlayback}
            disabled={Boolean(reduceMotion)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-moon text-midnight shadow-[0_10px_24px_rgba(246,196,83,0.26)] disabled:cursor-not-allowed disabled:opacity-55"
            aria-label={playing ? "Pause animatic" : "Play animatic"}
          >
            {playing ? <Pause size={19} /> : <Play size={19} className="ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={restart}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/74 hover:bg-white/8 hover:text-white"
            aria-label="Restart animatic"
          >
            <RotateCcw size={18} />
          </button>
        </div>

        <div className="flex gap-1.5" aria-label="Animatic progress">
          {bearTeaserFrames.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setFrameIndex(index);
                setPlaying(false);
              }}
              className="group h-8 flex-1 py-3"
              aria-label={`Show frame ${index + 1}: ${item.beat}`}
            >
              <span
                className={`block h-1 rounded-full ${
                  index <= frameIndex ? "bg-moon" : "bg-white/18"
                } group-hover:bg-white/55`}
              />
            </button>
          ))}
        </div>

        <p className="text-xs leading-5 text-white/55 md:max-w-44 md:text-right">
          Visual timing pass · final voice and score pending
        </p>
      </div>
    </div>
  );
}
