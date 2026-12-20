
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/data/products";
import { useInventory } from "@/context/InventoryContext";

type WishlistContextType = {
  wishlistItems: Product[];
  wishlistCount: number;
  isLoaded: boolean;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
};

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined
);

function validateWishlist(
  savedItems: unknown,
  currentProducts: Product[]
): Product[] {
  if (!Array.isArray(savedItems)) return [];

  const validItems: Product[] = [];

  savedItems.forEach((item) => {
    if (
      !item ||
      typeof item !== "object" ||
      !("id" in item) ||
      typeof item.id !== "string"
    ) {
      return;
    }

    const currentProduct = currentProducts.find(
      (product) => product.id === item.id
    );

    if (
      currentProduct &&
      !validItems.some((product) => product.id === currentProduct.id)
    ) {
      validItems.push(currentProduct);
    }
  });

  return validItems;
}

export function WishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { products, isLoaded: inventoryLoaded } = useInventory();

  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const hasInitialized = useRef(false);

  // Load wishlist after inventory has loaded.
  useEffect(() => {
    if (!inventoryLoaded || hasInitialized.current) return;

    hasInitialized.current = true;

    try {
      const savedWishlist = localStorage.getItem(
        "vasundhara-wishlist"
      );

      if (savedWishlist) {
        const parsedWishlist: unknown = JSON.parse(savedWishlist);

        setWishlistItems(
          validateWishlist(parsedWishlist, products)
        );
      }
    } catch (error) {
      console.error("Unable to load wishlist:", error);

      try {
        localStorage.removeItem("vasundhara-wishlist");
      } catch (storageError) {
        console.error("Unable to clear saved wishlist:", storageError);
      }

      setWishlistItems([]);
    } finally {
      setIsLoaded(true);
    }
  }, [inventoryLoaded, products]);

  // Keep wishlist details synchronized with latest inventory.
  useEffect(() => {
    if (!inventoryLoaded || !isLoaded) return;

    setWishlistItems((currentItems) => {
      const updatedItems = validateWishlist(currentItems, products);

      const hasChanged =
        updatedItems.length !== currentItems.length ||
        updatedItems.some(
          (product, index) => product !== currentItems[index]
        );

      return hasChanged ? updatedItems : currentItems;
    });
  }, [products, inventoryLoaded, isLoaded]);

  // Save wishlist whenever it changes.
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(
        "vasundhara-wishlist",
        JSON.stringify(wishlistItems)
      );
    } catch (error) {
      console.error("Unable to save wishlist:", error);
    }
  }, [wishlistItems, isLoaded]);

  // Add or remove a product from wishlist.
  const toggleWishlist = (product: Product) => {
    if (!isLoaded) return;

    const currentProduct = products.find(
      (item) => item.id === product.id
    );

    if (!currentProduct) return;

    setWishlistItems((currentItems) => {
      const exists = currentItems.some(
        (item) => item.id === currentProduct.id
      );

      if (exists) {
        return currentItems.filter(
          (item) => item.id !== currentProduct.id
        );
      }

      return [...currentItems, currentProduct];
    });
  };

  // Check whether a product is in wishlist.
  const isWishlisted = (productId: string) => {
    return wishlistItems.some(
      (item) => item.id === productId
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        wishlistCount: wishlistItems.length,
        isLoaded,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider");
  }

  return context;
}
