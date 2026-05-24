import Image from "next/image";
import { site } from "@/content/site";

const footerLinks = [
  { label: "Demo", href: "#demo" },
  { label: "Process", href: "#process" },
  { label: "Creators", href: "#creators" },
  { label: "Contact", href: "mailto:hello@moontoast.tech" },
];

export function Footer() {
  return (
    <footer className="story-shell px-6 pb-10 pt-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-[2rem] border border-ink/10 bg-white/62 px-6 py-8 shadow-[0_20px_60px_rgba(20,33,61,0.08)] backdrop-blur md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-4">
          <Image
            src="/assets/moon-toast-mark.svg"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11"
          />
          <div>
            <p className="font-story text-2xl text-midnight">{site.name}</p>
            <p className="text-sm text-midnight/68">
              {site.parentBrand} experiment
            </p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-4 text-sm font-medium text-midnight/72">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-midnight">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="max-w-xl text-sm leading-6 text-midnight/68">
          <p>{site.footerLine}</p>
          <p className="mt-2">Copyright 2026 StoryBloom Studios.</p>
        </div>
      </div>
    </footer>
  );
}
