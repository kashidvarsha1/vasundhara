
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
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

const WISHLIST_STORAGE_KEY = "vasundhara-wishlist";

function validateWishlist(
  savedItems: unknown,
  currentProducts: Product[]
): Product[] {
  if (!Array.isArray(savedItems)) return [];

  const validIds = new Set<string>();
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

    if (validIds.has(item.id)) return;

    const currentProduct = currentProducts.find(
      (product) => product.id === item.id
    );

    if (currentProduct) {
      validIds.add(currentProduct.id);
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

  // Restore wishlist after inventory is ready.
  useEffect(() => {
    if (!inventoryLoaded || hasInitialized.current) return;

    hasInitialized.current = true;

    try {
      const savedWishlist = localStorage.getItem(
        WISHLIST_STORAGE_KEY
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
        localStorage.removeItem(WISHLIST_STORAGE_KEY);
      } catch (storageError) {
        console.error("Unable to clear saved wishlist:", storageError);
      }

      setWishlistItems([]);
    } finally {
      setIsLoaded(true);
    }
  }, [inventoryLoaded, products]);

  // Synchronize wishlist with latest inventory.
  useEffect(() => {
    if (!inventoryLoaded || !isLoaded) return;

    setWishlistItems((currentItems) => {
      const updatedItems = validateWishlist(
        currentItems,
        products
      );

      const hasChanged =
        updatedItems.length !== currentItems.length ||
        updatedItems.some(
          (product, index) => product !== currentItems[index]
        );

      return hasChanged ? updatedItems : currentItems;
    });
  }, [products, inventoryLoaded, isLoaded]);

  // Persist wishlist changes.
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistItems)
      );
    } catch (error) {
      console.error("Unable to save wishlist:", error);
    }
  }, [wishlistItems, isLoaded]);

  // Add or remove a product.
  const toggleWishlist = useCallback(
    (product: Product) => {
      if (!inventoryLoaded || !isLoaded) return;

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
    },
    [products, inventoryLoaded, isLoaded]
  );

  // Check whether product is wishlisted.
  const isWishlisted = useCallback(
    (productId: string) => {
      return wishlistItems.some(
        (item) => item.id === productId
      );
    },
    [wishlistItems]
  );

  const wishlistCount = wishlistItems.length;

  const contextValue = useMemo(
    () => ({
      wishlistItems,
      wishlistCount,
      isLoaded,
      toggleWishlist,
      isWishlisted,
    }),
    [
      wishlistItems,
      wishlistCount,
      isLoaded,
      toggleWishlist,
      isWishlisted,
    ]
  );

  return (
    <WishlistContext.Provider value={contextValue}>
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
