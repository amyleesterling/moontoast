"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { site } from "@/content/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="story-shell sticky top-0 z-50 px-4 pt-4 md:px-6">
      <div className="mx-auto max-w-7xl rounded-full border border-ink/10 bg-[rgb(255_252_245_/_0.82)] px-4 py-3 backdrop-blur-xl shadow-[0_16px_40px_rgba(20,33,61,0.08)] md:px-6">
        <div className="flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3">
            <Image
              src="/assets/moon-toast-mark.svg"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10"
            />
            <div className="leading-tight">
              <div className="font-story text-xl text-midnight">{site.name}</div>
              <div className="text-sm text-midnight/68">by {site.parentBrand}</div>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-midnight/78 md:flex">
            {site.navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-midnight">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#vote"
              className="hidden rounded-full bg-moon px-5 py-3 text-sm font-semibold text-midnight shadow-[0_14px_30px_rgba(246,196,83,0.32)] hover:-translate-y-0.5 hover:bg-[#f2bb37] md:inline-flex"
            >
              Vote next story
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white/70 text-midnight md:hidden"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-4 flex flex-col gap-3 rounded-3xl border border-ink/8 bg-white/68 p-4 text-midnight">
                {site.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-2xl px-3 py-2 hover:bg-paper"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#vote"
                  onClick={() => setMenuOpen(false)}
                  className="mt-1 inline-flex justify-center rounded-full bg-moon px-5 py-3 text-sm font-semibold text-midnight shadow-[0_14px_30px_rgba(246,196,83,0.32)]"
                >
                  Vote next story
                </a>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
