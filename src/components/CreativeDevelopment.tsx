import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";

const decisions = [
  {
    title: "Bear",
    body: "Small cinnamon silhouette, moss scarf, careful movement. Bravery reads as loosening his grip—not becoming fearless.",
  },
  {
    title: "Pip",
    body: "A quick blue-gray wind reader with a russet cap. Pip offers practical confidence, never magical-sidekick wisdom.",
  },
  {
    title: "The painted world",
    body: "Gouache masses, watercolor atmosphere, paper grain, and selective motion. No plastic characters. No random style drift.",
  },
];

export function CreativeDevelopment() {
  return (
    <section className="story-shell px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Creative development"
          title="Before the page moves, the world needs rules"
          subtitle="The first visual-development pass locks the characters' silhouettes, scale, emotional range, and handmade material language before production multiplies them across shots."
          className="max-w-4xl"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.28fr_0.72fr]">
          <div className="story-card overflow-hidden rounded-[2rem] p-3 md:p-4">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[1.55rem] bg-paper">
              <Image
                src="/assets/creative/bear-teaser/character-development.png"
                alt="Character development sheet showing consistent views and expressions for Bear and Pip, plus the enormous mustard umbrella."
                fill
                sizes="(min-width: 1024px) 760px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid gap-4">
            {decisions.map((decision, index) => (
              <article
                key={decision.title}
                className="story-card paper-panel rounded-[1.6rem] p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber">
                  Locked decision {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-story text-3xl text-midnight">
                  {decision.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-midnight/72">
                  {decision.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
