"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  AudioLines,
  BookOpen,
  Clapperboard,
  Film,
  Palette,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

const icons = [BookOpen, Palette, Clapperboard, AudioLines, Film];

export function ProcessSteps() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="process" className="story-shell px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="How MoonToast works"
          subtitle="A storybook goes in. A production-ready animated short comes out."
          align="center"
          className="mx-auto"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {site.processSteps.map((step, index) => {
            const Icon = icons[index];

            return (
              <motion.article
                key={step.title}
                initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                  delay: index * 0.05,
                }}
                className="story-card rounded-[1.8rem] p-6"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-moon/22 text-midnight">
                  <Icon size={24} />
                </div>
                <div className="mt-5 text-sm font-semibold uppercase tracking-[0.24em] text-amber">
                  Step {index + 1}
                </div>
                <h3 className="mt-3 font-story text-3xl leading-tight text-midnight">
                  {step.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-midnight/74">
                  {step.body}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
