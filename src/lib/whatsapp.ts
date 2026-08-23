/**
 * WhatsApp is the primary CTA (per product intent). All contact paths —
 * nav button, contact method, gallery lightbox, contact form — funnel
 * through this single wa.me link builder.
 *
 * ⚠️ Placeholder number — replace with SD's real WhatsApp Business number
 * (international format, no "+", no spaces) before launch.
 */
export const WA_PHONE = "972500000000";

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_WA_MESSAGE = "היי! ראיתי את האתר ואשמח לקבל פרטים והצעת מחיר.";
