"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/SectionHeading";

type DemoFeatureProps = {
  demoVideo: boolean;
};

export function DemoFeature({ demoVideo }: DemoFeatureProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="demo" className="story-shell px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Flagship demo"
          title={site.storyTitle}
          subtitle={site.demoSummary}
          className="max-w-4xl"
        />
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 32 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="story-card mt-10 overflow-hidden rounded-[2rem] p-4 md:p-5"
        >
          <div className="relative overflow-hidden rounded-[1.6rem] border border-white/70 bg-midnight">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(246,196,83,0.24),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(20,33,61,0.18))]" />
            {demoVideo ? (
              <video
                controls
                className="relative aspect-video w-full"
                aria-label={`${site.storyTitle} demo video`}
              >
                <source src="/assets/demo-placeholder.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            ) : (
              <div
                role="img"
                aria-label={`${site.storyTitle} demo video placeholder`}
                className="relative flex aspect-video items-center justify-center overflow-hidden px-6 text-center"
              >
                <div className="absolute inset-x-0 top-0 flex gap-2 px-5 py-4">
                  {["Paper", "Storyboard", "Voice", "Motion"].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/72"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
                <div className="relative z-10 flex max-w-xl flex-col items-center gap-5">
                  <div className="flex h-18 w-18 items-center justify-center rounded-full bg-white/14 text-white shadow-[0_18px_50px_rgba(0,0,0,0.22)] ring-1 ring-white/18 backdrop-blur-sm">
                    <Play size={28} className="ml-1 fill-current" />
                  </div>
                  <div className="space-y-3">
                    <p className="font-story text-3xl text-white md:text-4xl">
                      Demo video coming soon
                    </p>
                    <p className="text-lg leading-8 text-white/74">
                      Drop your MoonToast demo reel here to showcase the current
                      adaptation and steer visitors toward the next-story vote.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
        <p className="mt-6 max-w-4xl text-base leading-7 text-midnight/68 md:text-lg">
          {site.videoNote}
        </p>
      </div>
    </section>
  );
}
