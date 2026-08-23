import { Wrap } from "@/components/wrap";
import { Reveal } from "@/components/reveal";
import { buildWhatsAppLink, GENERAL_WA_MESSAGE } from "@/lib/whatsapp";
import { ContactForm } from "@/components/contact-form";

const METHODS = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    value: "+972 50-000-0000",
    href: buildWhatsAppLink(GENERAL_WA_MESSAGE),
    external: true,
    icon: (
      <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.5A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.6-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 .9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.5.7 1.8.8 1.9.1.1.1.3 0 .5-.1.2-.2.4-.3.5l-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.8-1c.2-.3.4-.2.6-.1.3.1 1.6.8 1.9.9.3.1.4.2.5.3.1.2.1.7-.1 1.3Z" />
    ),
  },
  {
    key: "phone",
    label: "טלפון",
    value: "050-000-0000",
    href: "tel:+972500000000",
    icon: (
      <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1l-2.2 2.3Z" />
    ),
  },
  {
    key: "email",
    label: "אימייל",
    value: "hello@example.co.il",
    href: "mailto:hello@example.co.il",
    icon: (
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm8 7 8-5H4l8 5Zm0 2L4 8v10h16V8l-8 5Z" />
    ),
  },
  {
    key: "instagram",
    label: "Instagram",
    value: "@your.studio",
    href: "#",
    icon: (
      <path d="M12 2c2.7 0 3 0 4.1.1 1 0 1.6.2 2 .4.5.2.9.5 1.3.9.4.4.7.8.9 1.3.2.4.3 1 .4 2C21 7.7 21 8 21 12s0 4.3-.1 5.4c0 1-.2 1.6-.4 2-.2.5-.5.9-.9 1.3-.4.4-.8.7-1.3.9-.4.2-1 .3-2 .4-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.6-.2-2-.4a3.5 3.5 0 0 1-1.3-.9 3.5 3.5 0 0 1-.9-1.3c-.2-.4-.3-1-.4-2C3 16.3 3 16 3 12s0-4.3.1-5.4c0-1 .2-1.6.4-2 .2-.5.5-.9.9-1.3.4-.4.8-.7 1.3-.9.4-.2 1-.3 2-.4C7.7 2 8 2 12 2Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.2-8.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" />
    ),
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-[90px]">
      <Wrap>
        <Reveal className="mb-10">
          <div className="mb-3.5 font-mono text-xs tracking-[0.16em] text-muted uppercase">
            צור קשר
          </div>
          <h2 className="font-serif text-[30px] leading-[1.1] font-medium tracking-tight sm:text-[46px]">
            בואו ניצור משהו.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-[0.9fr_1.1fr] sm:gap-14">
          <Reveal className="flex flex-col gap-0.5">
            {METHODS.map((m, i) => (
              <a
                key={m.key}
                href={m.href}
                target={m.external ? "_blank" : undefined}
                rel={m.external ? "noopener noreferrer" : undefined}
                className={`group flex items-center gap-4 border-b border-line py-5 ${i === 0 ? "border-t" : ""}`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper-2">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-ink">
                    {m.icon}
                  </svg>
                </span>
                <span>
                  <span className="block font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
                    {m.label}
                  </span>
                  <span className="mono-ltr block text-lg font-semibold text-start transition-colors group-hover:text-laser">
                    {m.value}
                  </span>
                </span>
              </a>
            ))}
          </Reveal>

          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </Wrap>
    </section>
  );
}
