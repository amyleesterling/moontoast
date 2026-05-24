import { site } from "@/content/site";

export function StorySection() {
  return (
    <section className="story-shell px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="story-card rounded-[2rem] p-8 md:p-10">
          <span className="text-sm font-semibold uppercase tracking-[0.28em] text-amber">
            Why public domain
          </span>
          <h2 className="mt-5 font-story text-4xl text-midnight md:text-5xl">
            Beloved classics, adapted from the original source.
          </h2>
          <p className="mt-6 text-lg leading-8 text-midnight/78">
            {site.storySummary}
          </p>
        </div>
        <div className="story-card paper-panel flex rounded-[2rem] p-8 md:p-10">
          <div className="flex flex-col justify-between gap-8">
            <blockquote className="font-story text-4xl leading-tight text-midnight md:text-5xl">
              {site.storyQuote}
            </blockquote>
            <p className="max-w-2xl text-lg leading-8 text-midnight/78">
              {site.storyLine}
            </p>
            <div className="flex flex-wrap gap-3 text-sm font-medium text-cocoa">
              <span className="rounded-full bg-white/70 px-4 py-2">
                Original text first
              </span>
              <span className="rounded-full bg-white/70 px-4 py-2">
                Original-era illustration cues
              </span>
              <span className="rounded-full bg-white/70 px-4 py-2">
                Modern animation craft
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
