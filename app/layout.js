import { DM_Sans, Noto_Serif } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  variable: "--font-noto-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Ki Of Harmony | Reiki & Yoga with Naomi",
  description:
    "Reiki sessions and courses, and yoga classes to heal, nourish and harmonise body, mind and soul with Naomi.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${notoSerif.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
