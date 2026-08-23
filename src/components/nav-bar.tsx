"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppLink, GENERAL_WA_MESSAGE } from "@/lib/whatsapp";
import { Wrap } from "@/components/wrap";

const NAV_LINKS = [
  { href: "#works", label: "עבודות" },
  { href: "#services", label: "שירותים" },
  { href: "#about", label: "אודות" },
  { href: "#contact", label: "צור קשר" },
];

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[60] bg-paper/82 backdrop-blur-md backdrop-saturate-150 border-b transition-colors duration-300 ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <Wrap className="flex h-[70px] items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2 font-serif text-2xl font-bold tracking-tight">
          SD
          <span className="inline-block h-[7px] w-[7px] -translate-y-1 rounded-full bg-laser" />
          <small className="font-mono text-[10px] tracking-[0.18em] text-muted font-normal">
            הדפסה · לייזר
          </small>
        </a>

        <nav className="hidden items-center gap-7 sm:flex" aria-label="ניווט ראשי">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[15.5px] text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-px h-[1.5px] w-0 bg-ink transition-[width] duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href={buildWhatsAppLink(GENERAL_WA_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-ink px-[18px] py-2.5 text-[14.5px] font-semibold text-paper transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-black sm:inline-flex"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.6-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.5.7 1.8.8 1.9.1.1.1.3 0 .5-.1.2-.2.4-.3.5l-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.8-1c.2-.3.4-.2.6-.1.3.1 1.6.8 1.9.9.3.1.4.2.5.3.1.2.1.7-.1 1.3Z" />
          </svg>
          דברו איתנו
        </a>

        <button
          type="button"
          className="p-1.5 sm:hidden"
          aria-label="תפריט"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="my-1.5 block h-0.5 w-6 bg-ink" />
          <span className="my-1.5 block h-0.5 w-6 bg-ink" />
          <span className="my-1.5 block h-0.5 w-6 bg-ink" />
        </button>
      </Wrap>

      {menuOpen && (
        <nav
          aria-label="ניווט ראשי (נייד)"
          className="fixed inset-x-0 top-[70px] flex flex-col items-start gap-[18px] border-b border-line bg-paper px-6 py-5 sm:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15.5px] text-ink-soft"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={buildWhatsAppLink(GENERAL_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-[18px] py-2.5 text-[14.5px] font-semibold text-paper"
          >
            דברו איתנו
          </a>
        </nav>
      )}
    </header>
  );
}
