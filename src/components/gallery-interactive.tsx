"use client";

import { useState, type ReactNode } from "react";
import type { Craft, GalleryItem } from "@/data/gallery";
import { ILLUSTRATIONS } from "@/components/illustrations";
import { Reveal } from "@/components/reveal";
import { Lightbox } from "@/components/lightbox";

type FilterKey = "all" | Craft;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "הכל" },
  { key: "print", label: "הדפסות DTF" },
  { key: "laser", label: "חיתוך לייזר" },
];

const CRAFT_DOT: Record<Craft, string> = {
  print: "bg-print",
  laser: "bg-laser",
};

export function GalleryInteractive({
  heading,
  items,
}: {
  heading: ReactNode;
  items: GalleryItem[];
}) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visible = items.filter((item) => filter === "all" || item.craft === filter);

  return (
    <>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        {heading}
        <div className="flex flex-wrap gap-2" role="group" aria-label="סינון גלריה לפי טכניקה">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-full border-[1.5px] px-5 py-2.5 text-[15px] font-semibold transition-all duration-200 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
                  active
                    ? "border-ink bg-ink text-paper"
                    : "border-line text-ink-soft hover:border-ink hover:text-ink"
                }`}
              >
                {f.key !== "all" && (
                  <span className={`h-2 w-2 rounded-full ${CRAFT_DOT[f.key]}`} />
                )}
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="columns-1 gap-[22px] md:columns-2 lg:columns-3">
        {visible.map((item, i) => {
          const Art = ILLUSTRATIONS[item.illustration];
          return (
            <Reveal key={item.id} delayMs={(i % 6) * 40} className="mb-[22px] break-inside-avoid">
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group block w-full text-start overflow-hidden rounded-[14px] border border-line bg-white transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-1 hover:border-[#cfcdc3] hover:shadow-[0_18px_40px_-22px_rgba(26,26,22,0.35)]"
              >
                <span className="relative block overflow-hidden bg-paper-2">
                  <span className="mono-ltr absolute top-3 start-3 rounded-md bg-white/85 px-2 py-[3px] font-mono text-[11px] tracking-wide text-muted">
                    מס&apos; {item.id}
                  </span>
                  <span
                    className={`absolute top-3 end-3 h-3 w-3 rounded-full shadow-[0_0_0_3px_rgba(255,255,255,0.8)] ${CRAFT_DOT[item.craft]}`}
                  />
                  <Art className="block w-full transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.035]" />
                </span>
                <span className="block px-[17px] pt-4 pb-[18px]">
                  <span className="mb-2 block font-serif text-xl leading-tight font-bold">
                    {item.title}
                  </span>
                  <span className="flex items-baseline justify-between gap-2.5 border-t border-line pt-[11px] font-mono text-[11.5px] tracking-wide text-muted">
                    <span>{item.material} · {item.technique}</span>
                    <span className="whitespace-nowrap font-medium text-ink">{item.price}</span>
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>

      {selected && <Lightbox item={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
