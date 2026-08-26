"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";

type HeroProps = {
  heroIllustration: boolean;
};

export function Hero({ heroIllustration }: HeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="story-shell px-6 pb-18 pt-8 md:pb-24 md:pt-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 26 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="inline-flex rounded-full border border-moon/40 bg-white/70 px-4 py-2 text-sm font-semibold uppercase tracking-[0.22em] text-amber">
            {site.deckLine}
          </span>
          <h1 className="mt-6 text-balance font-story text-5xl leading-[1.02] text-midnight md:text-7xl">
            {site.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-midnight/78 md:text-xl">
            {site.heroSummary}
          </p>
          <p className="mt-5 text-sm uppercase tracking-[0.22em] text-cocoa/80">
            {site.heroMicrocopy}
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#demo"
              className="inline-flex items-center justify-center rounded-full bg-moon px-7 py-4 text-base font-semibold text-midnight shadow-[0_18px_35px_rgba(246,196,83,0.32)] hover:-translate-y-1 hover:bg-[#f2bb37]"
            >
              Watch the demo
            </a>
            <a
              href="#vote"
              className="inline-flex items-center justify-center rounded-full border border-midnight/14 bg-white/55 px-7 py-4 text-base font-semibold text-midnight hover:-translate-y-1 hover:bg-white/82"
            >
              Vote on the next story
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, x: 28 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: "easeOut", delay: 0.08 }}
          className="relative"
        >
          <div className="story-card relative overflow-hidden rounded-[2rem] p-4 md:p-5">
            <div className="absolute inset-x-10 top-6 h-14 rounded-full bg-softblue/45 blur-2xl" />
            <div className="absolute -right-5 top-12 h-28 w-28 rounded-full bg-rose/26 blur-2xl" />
            <div className="paper-panel relative min-h-[420px] overflow-hidden rounded-[1.7rem] border border-white/55 p-6 md:min-h-[560px] md:p-8">
              {heroIllustration ? (
                <div className="relative h-full min-h-[388px] overflow-hidden rounded-[1.4rem]">
                  <Image
                    src="/assets/creative/bear-teaser/hero-illustration.png"
                    alt="A very small bear and a tiny bird sail through a luminous sky beneath an enormous mustard-yellow umbrella."
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 42vw, 90vw"
                    priority
                  />
                </div>
              ) : (
                <div className="relative h-full min-h-[388px] overflow-hidden rounded-[1.4rem] bg-[linear-gradient(180deg,#fffaf1_0%,#f6edd9_100%)] p-6 md:p-8">
                  <motion.div
                    animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                    transition={{
                      duration: 7.2,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                    className="absolute right-10 top-8 h-28 w-28 rounded-full bg-moon/35 blur-2xl"
                  />
                  <motion.div
                    animate={reduceMotion ? undefined : { x: [0, 12, 0] }}
                    transition={{
                      duration: 8.5,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                    className="absolute left-[8%] top-[18%] h-[2px] w-24 rounded-full bg-midnight/20"
                  />
                  <motion.div
                    animate={reduceMotion ? undefined : { x: [0, 14, 0] }}
                    transition={{
                      duration: 9.2,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: 0.4,
                    }}
                    className="absolute right-[10%] top-[32%] h-[2px] w-28 rounded-full bg-midnight/18"
                  />
                  <motion.div
                    animate={reduceMotion ? undefined : { x: [0, 10, 0] }}
                    transition={{
                      duration: 7.4,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: 0.9,
                    }}
                    className="absolute left-[16%] top-[68%] h-[2px] w-20 rounded-full bg-midnight/16"
                  />

                  <div className="grid h-full min-h-[336px] gap-4 md:grid-cols-[1.1fr_0.9fr]">
                    <div className="rounded-[1.5rem] border border-white/70 bg-white/78 p-6 shadow-[0_12px_40px_rgba(20,33,61,0.08)]">
                      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber">
                        Next up for MoonToast
                      </p>
                      <h3 className="mt-4 font-story text-4xl leading-tight text-midnight">
                        Public-domain story worlds
                      </h3>
                      <p className="mt-4 text-base leading-7 text-midnight/74">
                        Vote on which classic tale should be adapted next, then
                        watch the MoonToast pipeline bring it to life with voice,
                        movement, and storybook texture.
                      </p>
                    </div>

                    <div className="grid gap-3">
                      {[
                        "Alice in Wonderland",
                        "Peter Rabbit",
                        "Wind in the Willows",
                        "The Secret Garden",
                      ].map((label) => (
                        <div
                          key={label}
                          className="rounded-[1.25rem] border border-midnight/8 bg-white/72 px-4 py-4 text-sm font-medium text-midnight shadow-[0_10px_24px_rgba(20,33,61,0.06)]"
                        >
                          {label}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-6 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-midnight shadow-[0_10px_24px_rgba(20,33,61,0.08)]">
                    Demo now. Community vote next.
                  </div>
                </div>
              )}

              <div className="absolute left-6 top-6 rounded-full bg-white/76 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-midnight shadow-[0_10px_24px_rgba(20,33,61,0.08)]">
                MoonToast by StoryBloom Studios
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
