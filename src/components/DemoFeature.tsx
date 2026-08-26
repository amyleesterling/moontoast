"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/SectionHeading";
import { StoryAnimatic } from "@/components/StoryAnimatic";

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
            ) : <StoryAnimatic />}
          </div>
        </motion.div>
        <p className="mt-6 max-w-4xl text-base leading-7 text-midnight/68 md:text-lg">
          {site.videoNote}
        </p>
      </div>
    </section>
  );
}
