
"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";

import { InventoryProvider } from "@/context/InventoryContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";

function StorefrontProvidersContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Admin pages must never mount the real storefront providers.
  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <InventoryProvider>
      <CartProvider>
        <WishlistProvider>{children}</WishlistProvider>
      </CartProvider>
    </InventoryProvider>
  );
}

export default function StorefrontProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <StorefrontProvidersContent>
        {children}
      </StorefrontProvidersContent>
    </Suspense>
  );
}
