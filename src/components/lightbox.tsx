"use client";

import { useEffect, useRef } from "react";
import type { GalleryItem } from "@/data/gallery";
import { ILLUSTRATIONS } from "@/components/illustrations";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const CRAFT_COLOR: Record<GalleryItem["craft"], string> = {
  print: "bg-print",
  laser: "bg-laser",
};

export function Lightbox({
  item,
  onClose,
}: {
  item: GalleryItem;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const Art = ILLUSTRATIONS[item.illustration];

  useEffect(() => {
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/55 p-6 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lb-title"
        className="relative grid w-full max-w-[880px] grid-cols-1 overflow-auto rounded-[18px] bg-paper sm:max-h-[90vh] sm:grid-cols-2"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="סגירה"
          className="absolute top-[18px] end-[18px] flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-xl text-ink transition-[transform,background-color] duration-200 hover:rotate-90 hover:bg-paper-2"
        >
          ×
        </button>

        <div className="flex items-center justify-center bg-paper-2 p-6">
          <Art className="max-h-[60vh] w-full" />
        </div>

        <div className="flex flex-col p-8 sm:p-9">
          <div className="mono-ltr mb-3 flex items-center gap-2.5 font-mono text-xs tracking-[0.1em] text-muted">
            <span className={`h-[9px] w-[9px] rounded-full ${CRAFT_COLOR[item.craft]}`} />
            <span>מס&apos; {item.id}</span>
            <span>·</span>
            <span className="text-ink-soft">{item.craftLabel}</span>
          </div>
          <h3 id="lb-title" className="mb-[18px] font-serif text-[28px] leading-tight font-medium sm:text-[34px]">
            {item.title}
          </h3>
          <p className="mb-6 text-ink-soft">{item.description}</p>

          <div className="border-t border-line">
            <SpecRow label="חומר" value={item.material} />
            <SpecRow label="טכניקה" value={item.technique} />
            <SpecRow label="טווח מחיר" value={item.price} />
          </div>

          <div className="mt-auto pt-6">
            <a
              href={buildWhatsAppLink(
                `היי! מעניינת אותי העבודה "${item.title}" (מס' ${item.id}). אפשר פרטים ומחיר?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full justify-center rounded-full bg-ink px-6 py-3.5 text-base font-semibold text-paper transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-black"
            >
              לפרטים על עבודה זו
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-line py-3 text-[15px]">
      <span className="text-muted">{label}</span>
      <span className="mono-ltr font-mono text-[13.5px] font-semibold">{value}</span>
    </div>
  );
}
