import type { Metadata } from "next";
import { Noto_Sans, Noto_Serif } from "next/font/google";
import "./globals.css";

const sans = Noto_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const serif = Noto_Serif({
  subsets: ["latin", "latin-ext"],
  variable: "--font-serif",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bacarıq xəritəsi — DMA demo",
  description:
    "Dövlət məşğulluq xidməti üçün qısa, izah edilə bilən psixometrik demo. Validasiya olunmuş rəsmi test deyil.",
  icons: {
    icon: "/dma-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="az" className={`${sans.variable} ${serif.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
