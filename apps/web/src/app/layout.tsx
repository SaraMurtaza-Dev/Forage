import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Forage — AI Zero-Waste Kitchen",
  description:
    "Snap a photo of your fridge, track expiring ingredients, and turn everyday leftovers into chef-crafted meals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${plusJakarta.variable} ${instrumentSerif.variable} min-h-screen bg-[#FAF9F6] text-[#18181B] antialiased selection:bg-emerald-100 selection:text-emerald-950`}
      >
        {children}
      </body>
    </html>
  );
}
