import type { IllustrationKey } from "@/components/illustrations";

export type Craft = "print" | "laser";

export interface GalleryItem {
  /** Zero-padded catalog index, e.g. "01". Displayed as the specimen number. */
  id: string;
  title: string;
  craft: Craft;
  /** Human-readable craft label shown in the lightbox, e.g. "הדפסת DTF". */
  craftLabel: string;
  material: string;
  technique: string;
  /** Display price string for Phase 1 — becomes structured SKU pricing in Phase 5 (payments). */
  price: string;
  description: string;
  /**
   * Phase 1 uses the studio's placeholder specimen illustrations (part of the
   * brand identity, not a stand-in to apologize for). A future phase can add
   * an optional `photo?: string` field alongside this without reshaping the
   * rest of the item.
   */
  illustration: IllustrationKey;
}

export const CRAFT_LABELS: Record<Craft, string> = {
  print: "הדפסת DTF",
  laser: "חיתוך וחריטת לייזר",
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "01",
    title: "חולצת טי מודפסת",
    craft: "print",
    craftLabel: "הדפסת DTF",
    material: "כותנה 100%",
    technique: "DTF · צבע מלא",
    price: "החל מ־45 ₪",
    description: "הדפסה מלאה, רכה ועמידה לכביסה. מתאימה ליחידה בודדת או לסדרה.",
    illustration: "tee",
  },
  {
    id: "02",
    title: "קפוצ'ון מותאם",
    craft: "print",
    craftLabel: "הדפסת DTF",
    material: "פוטר ממוזג",
    technique: "DTF · גב וחזה",
    price: "החל מ־120 ₪",
    description: "הדפסה על חזה, גב או שרוול — כולל צבעים מלאים ומעברים.",
    illustration: "hoodie",
  },
  {
    id: "03",
    title: "תיק בד ממותג",
    craft: "print",
    craftLabel: "הדפסת DTF",
    material: "קנבס טבעי",
    technique: "DTF",
    price: "החל מ־35 ₪",
    description: "מושלם למתנות, אירועים ומיתוג עסקי. הדפסה חדה על בד גס.",
    illustration: "tote",
  },
  {
    id: "04",
    title: "כרית מעוצבת",
    craft: "print",
    craftLabel: "הדפסת DTF",
    material: "פוליאסטר",
    technique: "DTF",
    price: "החל מ־60 ₪",
    description: "הדפסה על ציפית — מתנה אישית עם תמונה, שם או עיצוב.",
    illustration: "cushion",
  },
  {
    id: "05",
    title: "שלט עץ חרוט",
    craft: "laser",
    craftLabel: "חריטת לייזר",
    material: "לבוד ליבנה",
    technique: "לייזר · חריטה",
    price: "החל מ־90 ₪",
    description: "שילוט לבית או לעסק עם חריטה מדויקת וגימור נקי.",
    illustration: "sign",
  },
  {
    id: "06",
    title: "מחזיק מפתחות אקריל",
    craft: "laser",
    craftLabel: "חיתוך לייזר",
    material: "אקריל 3 מ״מ",
    technique: "לייזר · חיתוך",
    price: "החל מ־18 ₪",
    description: "מחזיקים בכל צורה — לוגו, שם או צורה מותאמת. מושלם למתנות בכמות.",
    illustration: "key",
  },
  {
    id: "07",
    title: "תג עור חרוט",
    craft: "laser",
    craftLabel: "חריטת לייזר",
    material: "עור אמיתי",
    technique: "לייזר · חריטה",
    price: "החל מ־25 ₪",
    description: "תגי עור לתיקים, כובעים ומוצרים — חריטה עדינה ועמידה.",
    illustration: "patch",
  },
  {
    id: "08",
    title: "קרש הגשה",
    craft: "laser",
    craftLabel: "חריטת לייזר",
    material: "במבוק",
    technique: "לייזר · חריטה",
    price: "החל מ־140 ₪",
    description: "קרש הגשה עם חריטה אישית — מתנה מושלמת לחתונות ואירועים.",
    illustration: "board",
  },
  {
    id: "09",
    title: "קישוט קיר גאומטרי",
    craft: "laser",
    craftLabel: "חיתוך לייזר",
    material: "MDF",
    technique: "לייזר · חיתוך",
    price: "החל מ־180 ₪",
    description: "עבודת חיתוך רב-שכבתית לקיר — עיצוב מודרני ונקי.",
    illustration: "wall",
  },
  {
    id: "10",
    title: "מארז מתנה חרוט",
    craft: "laser",
    craftLabel: "חריטת לייזר",
    material: "עץ מלא",
    technique: "לייזר · חריטה",
    price: "החל מ־75 ₪",
    description: "קופסת עץ עם חריטה — אריזה שהופכת למתנה בפני עצמה.",
    illustration: "gift",
  },
];
