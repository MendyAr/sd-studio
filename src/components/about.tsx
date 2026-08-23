import { Reveal } from "@/components/reveal";
import { ILLUSTRATIONS } from "@/components/illustrations";

const STATS = [
  { value: "2", label: "טכניקות" },
  { value: "5+", label: "סוגי חומר" },
  { value: "1—∞", label: "כמות להזמנה" },
];

export function About() {
  const SignArt = ILLUSTRATIONS.sign;

  return (
    <section id="about" className="py-16 sm:py-[90px]">
      <Reveal
        className="mx-[18px] grid grid-cols-1 items-center gap-10 rounded-[22px] bg-ink px-6 py-11 text-paper sm:mx-7 sm:grid-cols-2 sm:gap-14 sm:px-16 sm:py-16"
      >
        <div>
          <div className="mb-3.5 font-mono text-xs tracking-[0.16em] text-[#a9a89e] uppercase">
            על הסטודיו
          </div>
          <h2 className="mb-[22px] font-serif text-[28px] leading-[1.14] font-medium sm:text-[42px]">
            שתי מכונות, זוג ידיים,
            <br />
            ואובססיה אחת לדיוק.
          </h2>
          <p className="mb-[18px] text-[#c9c8bf]">
            מאחורי כל עבודה עומדת SD, שמפעילה את הסטודיו בעבודת יד לצד מכונת
            DTF מקצועית וחותכת לייזר. כל הזמנה מלווה אישית — מבחירת החומר ועד
            הבדיקה האחרונה לפני שהיא יוצאת לדרך.
          </p>
          <p className="mb-[18px] text-[#c9c8bf]">
            אין הזמנה קטנה מדי. יחידה אחת מקבלת את אותה תשומת לב כמו סדרה של
            מאה.
          </p>
          <div className="mt-3 flex flex-wrap gap-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <b className="block font-serif text-[40px] leading-none font-medium">{s.value}</b>
                <span className="font-mono text-[11.5px] tracking-wide text-[#a9a89e]">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div
          className="aspect-square overflow-hidden rounded-2xl border border-[#33322d] bg-[#232320]"
          style={{ "--illu-bg": "#232320" } as React.CSSProperties}
        >
          <SignArt className="h-full w-full" preserveAspectRatio="xMidYMid slice" />
        </div>
      </Reveal>
    </section>
  );
}
