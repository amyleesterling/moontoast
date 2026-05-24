"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Vote } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import type { StoryCandidate } from "@/content/stories";

const STORAGE_KEY = "moontoast-selected-story";

type StoryWithVotes = StoryCandidate & {
  votes: number;
};

type VoteResponse = {
  mode: "preview";
  activeStoryId?: string;
  stories: StoryWithVotes[];
};

export function VoteSection() {
  const reduceMotion = useReducedMotion();
  const [stories, setStories] = useState<StoryWithVotes[]>([]);
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(() => {
    if (typeof window === "undefined") {
      return null;
    }

    return window.localStorage.getItem(STORAGE_KEY);
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(
    "Cast a browser-based vote for the next MoonToast adaptation.",
  );
  const [mode, setMode] = useState<"preview">("preview");

  useEffect(() => {
    async function loadVotes() {
      const response = await fetch("/api/votes", { cache: "no-store" });
      const data = (await response.json()) as VoteResponse;
      setMode(data.mode);
      setStories(data.stories);
    }

    void loadVotes();
  }, []);

  const totalVotes = useMemo(
    () => stories.reduce((sum, story) => sum + story.votes, 0),
    [stories],
  );

  async function handleVote(storyId: string) {
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/votes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          storyId,
          previousStoryId: selectedStoryId,
        }),
      });

      const data = (await response.json()) as VoteResponse | { error: string };

      if (!response.ok || !("stories" in data)) {
        throw new Error("Unable to record vote");
      }

      setStories(data.stories);
      setSelectedStoryId(storyId);
      window.localStorage.setItem(STORAGE_KEY, storyId);
      setMessage(
        "Your vote is in. You can switch your pick later from this browser if another story steals your heart.",
      );
    } catch {
      setMessage("That vote did not land. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="vote" className="story-shell px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Vote on the next story"
            title="Choose the next public-domain classic MoonToast should animate"
            subtitle="These four are strong U.S. public-domain candidates for 2026, chosen for popularity, visual potential, and storybook charm."
            className="max-w-4xl"
          />
          <div className="story-card rounded-[1.5rem] px-5 py-4 text-sm leading-6 text-midnight/72 md:max-w-sm">
            <p className="font-semibold uppercase tracking-[0.22em] text-amber">
              Vote mode
            </p>
            <p className="mt-2">
              {mode === "preview"
                ? "Preview tally mode is active. Votes work in this build, and a shared production store can be connected later."
                : "Live tally mode is active."}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stories.map((story, index) => {
            const percentage =
              totalVotes > 0 ? Math.round((story.votes / totalVotes) * 100) : 0;
            const selected = selectedStoryId === story.id;

            return (
              <motion.article
                key={story.id}
                initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  ease: "easeOut",
                  delay: index * 0.06,
                }}
                className="story-card flex h-full flex-col rounded-[1.8rem] p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber">
                      {story.firstPublished}
                    </p>
                    <h3 className="mt-3 font-story text-3xl leading-tight text-midnight">
                      {story.title}
                    </h3>
                    <p className="mt-2 text-sm text-midnight/60">
                      {story.author}
                    </p>
                  </div>
                  {selected ? (
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-moon/25 text-midnight">
                      <Sparkles size={18} />
                    </span>
                  ) : null}
                </div>

                <p className="mt-5 text-base leading-7 text-midnight/76">
                  {story.shortPitch}
                </p>
                <p className="mt-4 text-sm leading-6 text-cocoa">
                  {story.adaptationAngle}
                </p>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-sm font-medium text-midnight/70">
                    <span>{story.votes} votes</span>
                    <span>{percentage}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-midnight/8">
                    <div
                      className="h-full rounded-full bg-[linear-gradient(90deg,#f6c453_0%,#d98e35_100%)]"
                      style={{ width: `${Math.max(percentage, story.votes ? 8 : 0)}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => void handleVote(story.id)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-moon px-5 py-3 text-sm font-semibold text-midnight shadow-[0_14px_30px_rgba(246,196,83,0.28)] hover:-translate-y-0.5 hover:bg-[#f2bb37] disabled:cursor-wait disabled:opacity-70"
                  >
                    <Vote size={16} />
                    {selected ? "Voted here" : "Vote for this story"}
                  </button>
                  <a
                    href={story.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-midnight/72 underline decoration-midnight/25 underline-offset-4 hover:text-midnight"
                  >
                    Read the source text
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="story-card mt-8 rounded-[1.8rem] px-6 py-5 text-sm leading-6 text-midnight/72">
          <p>{message}</p>
          <p className="mt-2">
            Public-domain reminder: MoonToast should adapt the original texts and
            original-era illustrations only, not later branded or trademarked
            adaptations.
          </p>
        </div>
      </div>
    </section>
  );
}
