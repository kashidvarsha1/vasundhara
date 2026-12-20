
import type { Metadata } from "next";
import {
  Bodoni_Moda,
  Manrope,
  Noto_Serif_Devanagari,
} from "next/font/google";

import StorefrontProviders from "@/components/providers/StorefrontProviders";

import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-bodoni",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  variable: "--font-devanagari",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "VASUNDHARA | Elegance Woven in Every Thread",
    template: "%s | VASUNDHARA",
  },
  description:
    "Discover timeless Indian sarees celebrating heritage, craftsmanship and contemporary elegance.",
  openGraph: {
    title: "VASUNDHARA | Elegance Woven in Every Thread",
    description:
      "Explore timeless Indian sarees inspired by India's rich textile heritage.",
    type: "website",
    siteName: "VASUNDHARA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${bodoniModa.variable} ${manrope.variable} ${notoSerifDevanagari.variable} antialiased`}
      >
        <StorefrontProviders>{children}</StorefrontProviders>
      </body>
    </html>
  );
}
