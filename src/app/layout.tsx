
import type { Metadata } from "next";
import { InventoryProvider } from "@/context/InventoryContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import "./globals.css";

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
      <body>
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
