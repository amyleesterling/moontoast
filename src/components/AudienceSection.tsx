import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

export function AudienceSection() {
  return (
    <section id="creators" className="story-shell px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="For authors, publishers, educators, and dreamers"
          subtitle={site.audienceBody}
          className="max-w-4xl"
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {site.audiences.map((audience) => (
            <article
              key={audience}
              className="story-card rounded-[1.8rem] px-6 py-7"
            >
              <div className="text-sm font-semibold uppercase tracking-[0.24em] text-amber">
                Audience
              </div>
              <h3 className="mt-4 font-story text-3xl leading-tight text-midnight">
                {audience}
              </h3>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <a
            href="#join"
            className="inline-flex rounded-full bg-moon px-7 py-4 text-base font-semibold text-midnight shadow-[0_18px_35px_rgba(246,196,83,0.32)] hover:-translate-y-1 hover:bg-[#f2bb37]"
          >
            Bring a story to life
          </a>
        </div>
      </div>
    </section>
  );
}
