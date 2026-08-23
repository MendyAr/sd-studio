import { Wrap } from "@/components/wrap";
import { Reveal } from "@/components/reveal";
import { ILLUSTRATIONS } from "@/components/illustrations";

const MATERIALS = ["בד", "עץ", "אקריל", "עור", "MDF"];

export function Hero() {
  const TeeArt = ILLUSTRATIONS.tee;

  return (
    <section className="pt-[118px] pb-[50px] sm:pt-[140px] sm:pb-[70px]">
      <Wrap className="grid grid-cols-1 items-center gap-10 sm:grid-cols-[1.15fr_0.85fr] sm:gap-14">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-muted uppercase before:content-[''] before:h-px before:w-[34px] before:bg-muted">
            הדפסת DTF · חיתוך וחריטת לייזר
          </div>
          <h1 className="mb-6 font-serif text-[40px] leading-[1.08] font-medium tracking-tight sm:text-[68px]">
            הופכים בד וחומר
            <br />ל<span className="text-laser">מוצר שלך.</span>
          </h1>
          <p className="mb-8 max-w-[30em] text-lg text-ink-soft sm:text-[19px]">
            סטודיו להדפסת DTF וחיתוך לייזר. עבודה מדויקת על בד, עץ, אקריל ועור —
            מיחידה אחת ועד סדרה שלמה, מהרעיון ועד המוצר המוגמר.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#works"
              className="rounded-full bg-ink px-[26px] py-3.5 text-base font-semibold text-paper transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-black"
            >
              צפו בעבודות
            </a>
            <a
              href="#contact"
              className="rounded-full border-[1.5px] border-line px-6 py-3.5 text-base font-semibold transition-colors hover:border-ink hover:bg-white"
            >
              קבלו הצעת מחיר
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-[22px] gap-y-2.5 font-mono text-[12.5px] tracking-wide text-muted">
            {MATERIALS.map((m) => (
              <span key={m} className="flex items-center gap-2 before:content-[''] before:h-1 before:w-1 before:rounded-full before:bg-muted">
                {m}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="relative aspect-[4/4.4] overflow-hidden rounded-2xl border border-line bg-paper-2">
          <TeeArt className="block h-full w-full" preserveAspectRatio="xMidYMid slice" />
          <span className="mono-ltr absolute bottom-4 end-4 flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-[7px] font-mono text-[11px] text-ink-soft">
            <span className="h-2 w-2 rounded-full bg-print" />
            DTF · דוגמה
          </span>
        </Reveal>
      </Wrap>

      <Wrap>
        <Capabilities />
      </Wrap>
    </section>
  );
}

function Capabilities() {
  return (
    <div className="mt-5 grid grid-cols-1 border-t border-b border-line py-6 sm:grid-cols-2">
      <div className="border-b border-line px-1.5 py-7 sm:border-b-0 sm:border-e sm:px-10">
        <div className="mb-3.5 flex items-center gap-3">
          <span className="h-[11px] w-[11px] rounded-full bg-print" />
          <h3 className="font-serif text-2xl font-bold">הדפסת DTF</h3>
          <span className="mono-ltr ms-auto font-mono text-xs text-muted">01</span>
        </div>
        <p className="max-w-[34em] text-[16.5px] text-ink-soft">
          צבע מלא, עמיד ובוהק על כל בד. חולצות, קפוצ&apos;ונים, תיקים וטקסטיל
          מותאם אישית — מיחידה בודדת ועד סדרה שלמה לצוות או לאירוע.
        </p>
      </div>
      <div className="px-1.5 py-7 sm:px-10">
        <div className="mb-3.5 flex items-center gap-3">
          <span className="h-[11px] w-[11px] rounded-full bg-laser" />
          <h3 className="font-serif text-2xl font-bold">חיתוך וחריטת לייזר</h3>
          <span className="mono-ltr ms-auto font-mono text-xs text-muted">02</span>
        </div>
        <p className="max-w-[34em] text-[16.5px] text-ink-soft">
          חיתוך וחריטה מדויקים על עץ, אקריל, עור ו-MDF. שילוט, מתנות ממותגות,
          קישוט וחפצי עיצוב עם גימור נקי לפרט האחרון.
        </p>
      </div>
    </div>
  );
}
