import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

export function ArtDirectionSection() {
  return (
    <section className="story-shell px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl rounded-[2.4rem] bg-midnight px-8 py-12 text-white shadow-[0_30px_80px_rgba(20,33,61,0.22)] md:px-12 md:py-16">
        <SectionHeading
          title="Illustration first. Animation second."
          subtitle={site.artDirectionBody}
          tone="light"
          className="max-w-4xl"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {site.artDirectionPoints.map((point) => (
            <div
              key={point}
              className="rounded-[1.6rem] border border-white/10 bg-white/6 p-6 backdrop-blur"
            >
              <div className="text-sm font-semibold uppercase tracking-[0.24em] text-moon">
                Promise
              </div>
              <p className="mt-4 font-story text-3xl leading-tight text-white">
                {point}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-3xl font-story text-3xl leading-tight text-white/92 md:text-4xl">
          The best animated storybooks should still feel like books.
        </p>
      </div>
    </section>
  );
}
