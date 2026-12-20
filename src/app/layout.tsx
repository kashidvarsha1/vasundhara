
import type { Metadata } from "next";
import {
  Bodoni_Moda,
  Manrope,
  Noto_Serif_Devanagari,
} from "next/font/google";

import { InventoryProvider } from "@/context/InventoryContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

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
  title: "VASUNDHARA | Elegance Woven in Every Thread",
  description:
    "Discover timeless Indian sarees celebrating heritage, craftsmanship and contemporary elegance.",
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
        <InventoryProvider>
          <CartProvider>
            <WishlistProvider>
              {children}
            </WishlistProvider>
          </CartProvider>
        </InventoryProvider>
      </body>
    </html>
  );
}
