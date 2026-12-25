import type { Metadata } from "next";
import {
  Anton,
  Cormorant_Garamond,
  Instrument_Serif,
  Space_Mono,
} from "next/font/google";
import "./globals.css";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { CustomCursor } from "@/components/CustomCursor";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PaperGrain } from "@/components/PaperGrain";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO_DATA.profile.fullName} — ${PORTFOLIO_DATA.profile.headline}`,
  description: PORTFOLIO_DATA.profile.siteDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${instrumentSerif.variable} ${cormorantGaramond.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen bg-[#C4BCB3] text-[#1D1D1B] antialiased">
        <PaperGrain />
        <SmoothScroll />
        <Preloader />
        <CustomCursor />
        <Navbar />
        <div className="pt-[84px]">
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
