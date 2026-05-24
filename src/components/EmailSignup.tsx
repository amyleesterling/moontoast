"use client";

import { FormEvent, useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site";

const audienceOptions = [
  "Author",
  "Publisher",
  "Educator",
  "Parent",
  "Studio",
  "Other",
];

export function EmailSignup() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="join" className="story-shell px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="story-card grid gap-10 rounded-[2.4rem] p-8 md:grid-cols-[0.88fr_1.12fr] md:p-10 lg:p-12">
          <div>
            <SectionHeading
              title="Want to animate a storybook?"
              subtitle={site.signupBody}
            />
            <div className="mt-8 rounded-[1.6rem] bg-midnight px-6 py-7 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-moon">
                Early access
              </p>
              <p className="mt-3 font-story text-3xl leading-tight">
                Pilot opportunities for studios, educators, and story dreamers.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5">
            <label className="grid gap-2 text-sm font-semibold text-midnight">
              Name
              <input
                name="name"
                type="text"
                required
                className="rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base font-normal outline-none focus:border-midnight/35 focus:bg-white"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-midnight">
              Email
              <input
                name="email"
                type="email"
                required
                className="rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base font-normal outline-none focus:border-midnight/35 focus:bg-white"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-midnight">
              I am a...
              <select
                name="role"
                defaultValue="Author"
                className="rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base font-normal outline-none focus:border-midnight/35 focus:bg-white"
              >
                {audienceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-midnight">
              Message
              <textarea
                name="message"
                rows={5}
                className="rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-base font-normal outline-none focus:border-midnight/35 focus:bg-white"
              />
            </label>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex justify-center rounded-full bg-moon px-7 py-4 text-base font-semibold text-midnight shadow-[0_18px_35px_rgba(246,196,83,0.32)] hover:-translate-y-1 hover:bg-[#f2bb37]"
              >
                Join the list
              </button>
              {submitted ? (
                <p className="text-sm leading-6 text-cocoa">{site.signupSuccess}</p>
              ) : (
                <p className="text-sm leading-6 text-midnight/62">
                  Frontend-only for now. Ready for Formspree, Resend, or a server
                  action later.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
