"use client";

import { useId, useState, type FormEvent } from "react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const INTEREST_OPTIONS = [
  "הדפסת DTF על בד",
  "חיתוך / חריטת לייזר",
  "עוד לא בטוח/ה — צריך ייעוץ",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const nameId = useId();
  const typeId = useId();
  const msgId = useId();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = `היי! שמי ${name.trim() || "—"}.\nמעניין אותי: ${interest}.\nפרטים: ${
      message.trim() || "—"
    }`;
    window.open(buildWhatsAppLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[18px] border border-line bg-white p-8"
    >
      <h3 className="mb-1.5 font-serif text-2xl font-bold">בקשת הצעת מחיר</h3>
      <p className="mb-[22px] text-[14.5px] text-muted">
        ממלאים, ואנחנו חוזרים אליכם בוואטסאפ עם פרטים.
      </p>

      <div className="mb-4">
        <label htmlFor={nameId} className="mb-[7px] block text-[13.5px] font-semibold text-ink-soft">
          שם
        </label>
        <input
          id={nameId}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="איך קוראים לך?"
          className="w-full rounded-[10px] border-[1.5px] border-line bg-paper px-3.5 py-3 text-base transition-colors focus:border-ink focus:outline-none"
        />
      </div>

      <div className="mb-4">
        <label htmlFor={typeId} className="mb-[7px] block text-[13.5px] font-semibold text-ink-soft">
          מה מעניין אתכם?
        </label>
        <select
          id={typeId}
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className="w-full rounded-[10px] border-[1.5px] border-line bg-paper px-3.5 py-3 text-base transition-colors focus:border-ink focus:outline-none"
        >
          {INTEREST_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label htmlFor={msgId} className="mb-[7px] block text-[13.5px] font-semibold text-ink-soft">
          פרטים
        </label>
        <textarea
          id={msgId}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="כמות, חומר, גודל, רעיון לעיצוב…"
          rows={4}
          className="w-full resize-y rounded-[10px] border-[1.5px] border-line bg-paper px-3.5 py-3 text-base transition-colors focus:border-ink focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="mt-1 flex w-full justify-center rounded-full bg-ink px-6 py-3.5 text-base font-semibold text-paper transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-black"
      >
        שליחה בוואטסאפ
      </button>
    </form>
  );
}
