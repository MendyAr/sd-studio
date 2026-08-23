import type { Metadata } from "next";
import { Frank_Ruhl_Libre, Assistant, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const frankRuhl = Frank_Ruhl_Libre({
  variable: "--font-frank-ruhl",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "700", "900"],
});

const assistant = Assistant({
  variable: "--font-assistant",
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "SD — הדפסת DTF וחיתוך לייזר",
  description:
    "סטודיו להדפסת DTF וחיתוך לייזר. עבודה מדויקת על בד, עץ, אקריל ועור — מיחידה אחת ועד סדרה שלמה.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="he"
      dir="rtl"
      className={`${frankRuhl.variable} ${assistant.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-paper text-ink font-sans text-[17px] leading-relaxed antialiased selection:bg-ink selection:text-paper">
        {children}
      </body>
    </html>
  );
}
