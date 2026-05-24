import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

type BeforeAfterProps = {
  storybookPage: boolean;
  animationStill: boolean;
};

export function BeforeAfter({
  storybookPage,
  animationStill,
}: BeforeAfterProps) {
  return (
    <section id="before-after" className="story-shell px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="From page to motion"
          subtitle={site.beforeAfterSubtitle}
          align="center"
          className="mx-auto"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="story-card rounded-[2rem] p-5 md:p-6">
            <div className="paper-panel relative min-h-[320px] overflow-hidden rounded-[1.6rem] border border-white/70 p-5">
              {storybookPage ? (
                <Image
                  src="/assets/storybook-page-placeholder.png"
                  alt="Storybook page placeholder"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 92vw"
                />
              ) : (
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-[1.2rem] border border-ink/8 bg-[linear-gradient(180deg,#fffdf8_0%,#fff5e3_100%)] p-6">
                  <div className="h-full rounded-[1.2rem] border border-ink/8 bg-white/58 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]">
                    <div className="mx-auto h-28 w-36 rounded-t-full bg-moon/72" />
                    <div className="mx-auto mt-4 h-10 w-10 rounded-full bg-cocoa" />
                    <div className="mx-auto mt-2 h-14 w-12 rounded-[42%] bg-cocoa" />
                    <div className="mt-8 space-y-3">
                      <div className="h-2 rounded-full bg-midnight/12" />
                      <div className="h-2 w-11/12 rounded-full bg-midnight/10" />
                      <div className="h-2 w-9/12 rounded-full bg-midnight/10" />
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="px-2 pb-2 pt-6">
              <h3 className="font-story text-3xl text-midnight">Storybook page</h3>
              <p className="mt-3 text-lg leading-8 text-midnight/76">
                A hand-painted world: textured paper, expressive characters, and
                the quiet rhythm of a read-aloud story.
              </p>
            </div>
          </article>

          <article className="story-card rounded-[2rem] p-5 md:p-6">
            <div className="relative min-h-[320px] overflow-hidden rounded-[1.6rem] border border-white/20 bg-midnight p-5">
              {animationStill ? (
                <Image
                  src="/assets/animation-still-placeholder.png"
                  alt="Animated scene placeholder"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40vw, 92vw"
                />
              ) : (
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-[1.2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(246,196,83,0.25),transparent_30%),linear-gradient(180deg,#1d3158_0%,#14213d_100%)] p-6">
                  <div className="absolute left-4 right-4 top-4 flex justify-between text-[10px] uppercase tracking-[0.32em] text-white/55">
                    <span>Scene 04</span>
                    <span>Wind lift</span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(20,33,61,0.74))]" />
                  <div className="absolute left-[16%] top-[44%] h-24 w-24 rounded-full bg-white/6 blur-md" />
                  <div className="absolute right-[16%] top-[26%] h-28 w-28 rounded-full bg-moon/16 blur-2xl" />
                  <div className="absolute bottom-16 left-[30%] h-20 w-16 rounded-[42%] bg-cocoa shadow-[0_20px_40px_rgba(0,0,0,0.28)]" />
                  <div className="absolute bottom-[6.2rem] left-[34.5%] h-6 w-6 rounded-full bg-cocoa" />
                  <div className="absolute bottom-[7.4rem] left-[39%] h-8 w-3 -rotate-25 rounded-full bg-softblue" />
                  <div className="absolute bottom-[6.6rem] right-[26%] h-5 w-8 rounded-full bg-white/72" />
                  <div className="absolute bottom-[7.2rem] right-[29%] h-4 w-2 rounded-full bg-white/72" />
                  <div className="absolute bottom-[7.2rem] right-[24%] h-4 w-2 rounded-full bg-white/72" />
                  <div className="absolute left-[18%] top-[32%] h-[2px] w-20 rounded-full bg-white/20" />
                  <div className="absolute right-[18%] top-[48%] h-[2px] w-24 rounded-full bg-white/18" />
                </div>
              )}
            </div>
            <div className="px-2 pb-2 pt-6">
              <h3 className="font-story text-3xl text-midnight">Animated scene</h3>
              <p className="mt-3 text-lg leading-8 text-midnight/76">
                The same world in motion: drifting wind, soft camera movement,
                narration, character performance, and sound design.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
