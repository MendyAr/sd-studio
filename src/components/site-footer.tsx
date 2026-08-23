import { Wrap } from "@/components/wrap";

const FOOTER_LINKS = [
  { href: "#works", label: "עבודות" },
  { href: "#services", label: "שירותים" },
  { href: "#about", label: "אודות" },
  { href: "#contact", label: "צור קשר" },
];

export function SiteFooter() {
  return (
    <footer className="mt-[90px] border-t border-line pt-12 pb-10">
      <Wrap className="flex flex-wrap items-start justify-between gap-7">
        <a href="#top" className="flex items-baseline gap-2 font-serif text-2xl font-bold tracking-tight">
          SD
          <span className="inline-block h-[7px] w-[7px] -translate-y-1 rounded-full bg-laser" />
          <small className="font-mono text-[10px] tracking-[0.18em] text-muted font-normal">
            הדפסה · לייזר
          </small>
        </a>
        <nav className="flex flex-wrap gap-6 text-[15px] text-ink-soft" aria-label="ניווט תחתון">
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
      </Wrap>
      <Wrap>
        <p className="mt-[26px] font-mono text-[11.5px] tracking-wide text-muted">
          © 2026 SD — כל הזכויות שמורות · אזור השרון
        </p>
      </Wrap>
    </footer>
  );
}
