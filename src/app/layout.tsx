import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Instrument_Serif,
  Playfair_Display,
  Space_Mono,
} from "next/font/google";
import "./globals.css";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { CustomCursor } from "@/components/CustomCursor";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PaperGrain } from "@/components/PaperGrain";
import { PaperUnfold } from "@/components/PaperUnfold";
import { RouteCurtain } from "@/components/RouteCurtain";
import { SmoothScroll } from "@/components/SmoothScroll";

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

const playfairDisplay = Playfair_Display({
  weight: ["400", "600", "700", "900"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO_DATA.profile.fullName} — The Paper Portfolio`,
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
      className={`${instrumentSerif.variable} ${cormorantGaramond.variable} ${playfairDisplay.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen bg-[#1C1C19] text-[#1C1C19] antialiased">
        <PaperGrain />
        <SmoothScroll />
        <CustomCursor />
        <RouteCurtain />
        <PaperUnfold>
          <Navbar />
          <div className="min-h-screen bg-[#C4BCB3] pt-[76px]">
            <main>{children}</main>
            <Footer />
          </div>
        </PaperUnfold>
      </body>
    </html>
  );
}
