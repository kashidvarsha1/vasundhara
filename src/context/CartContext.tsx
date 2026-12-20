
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

type CartItem = {
  product: Product;
  quantity: number;
};

type CartContextType = {
  cartItems: CartItem[];
  cartCount: number;
  subtotal: number;
  isLoaded: boolean;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = "vasundhara-cart";

function validateCart(
  savedItems: unknown,
  currentProducts: Product[]
): CartItem[] {
  if (!Array.isArray(savedItems)) return [];

  const validItems = new Map<string, CartItem>();

  for (const item of savedItems) {
    if (
      !item ||
      typeof item !== "object" ||
      !("product" in item) ||
      !("quantity" in item)
    ) {
      continue;
    }

    const savedProduct = item.product as Product;
    const savedQuantity = item.quantity;

    if (
      !savedProduct ||
      typeof savedProduct.id !== "string" ||
      typeof savedQuantity !== "number" ||
      !Number.isFinite(savedQuantity) ||
      savedQuantity < 1
    ) {
      continue;
    }

    const currentProduct = currentProducts.find(
      (product) => product.id === savedProduct.id
    );

    if (!currentProduct || currentProduct.stock <= 0) continue;

    const quantity = Math.floor(savedQuantity);
    const existingItem = validItems.get(currentProduct.id);

    const combinedQuantity = Math.min(
      (existingItem?.quantity ?? 0) + quantity,
      currentProduct.stock
    );

    validItems.set(currentProduct.id, {
      product: currentProduct,
      quantity: combinedQuantity,
    });
  }

  return Array.from(validItems.values());
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { products, isLoaded: inventoryLoaded } = useInventory();

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const hasInitialized = useRef(false);

  // Restore saved cart after inventory is ready.
  useEffect(() => {
    if (!inventoryLoaded || hasInitialized.current) return;

    hasInitialized.current = true;

    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);

      if (savedCart) {
        const parsedCart: unknown = JSON.parse(savedCart);
        setCartItems(validateCart(parsedCart, products));
      }
    } catch (error) {
      console.error("Unable to load cart:", error);

      try {
        localStorage.removeItem(CART_STORAGE_KEY);
      } catch (storageError) {
        console.error("Unable to clear saved cart:", storageError);
      }

      setCartItems([]);
    } finally {
      setIsLoaded(true);
    }
  }, [inventoryLoaded, products]);

  // Synchronize cart with the latest inventory.
  useEffect(() => {
    if (!inventoryLoaded || !isLoaded) return;

    setCartItems((currentItems) => {
      let hasChanged = false;

      const updatedItems = currentItems.reduce<CartItem[]>(
        (validItems, item) => {
          const latestProduct = products.find(
            (product) => product.id === item.product.id
          );

          if (!latestProduct || latestProduct.stock <= 0) {
            hasChanged = true;
            return validItems;
          }

          const quantity = Math.min(
            item.quantity,
            latestProduct.stock
          );

          if (
            latestProduct !== item.product ||
            quantity !== item.quantity
          ) {
            hasChanged = true;
          }

          validItems.push({
            product: latestProduct,
            quantity,
          });

          return validItems;
        },
        []
      );

      return hasChanged ? updatedItems : currentItems;
    });
  }, [products, inventoryLoaded, isLoaded]);

  // Persist cart changes.
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cartItems)
      );
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }, [cartItems, isLoaded]);

  // Add product using current inventory data.
  const addToCart = useCallback(
    (product: Product, quantity = 1) => {
      if (
        !inventoryLoaded ||
        !isLoaded ||
        !Number.isFinite(quantity) ||
        quantity < 1
      ) {
        return;
      }

      const currentProduct = products.find(
        (item) => item.id === product.id
      );

      if (!currentProduct || currentProduct.stock <= 0) return;

      const requestedQuantity = Math.floor(quantity);

      setCartItems((currentItems) => {
        const existingItem = currentItems.find(
          (item) => item.product.id === currentProduct.id
        );

        if (existingItem) {
          const updatedQuantity = Math.min(
            existingItem.quantity + requestedQuantity,
            currentProduct.stock
          );

          return currentItems.map((item) =>
            item.product.id === currentProduct.id
              ? {
                  product: currentProduct,
                  quantity: updatedQuantity,
                }
              : item
          );
        }

        return [
          ...currentItems,
          {
            product: currentProduct,
            quantity: Math.min(
              requestedQuantity,
              currentProduct.stock
            ),
          },
        ];
      });
    },
    [products, inventoryLoaded, isLoaded]
  );

  // Remove product.
  const removeFromCart = useCallback((productId: string) => {
    setCartItems((currentItems) =>
      currentItems.filter(
        (item) => item.product.id !== productId
      )
    );
  }, []);

  // Update quantity within available stock.
  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (!Number.isFinite(quantity) || quantity < 1) return;

      const currentProduct = products.find(
        (product) => product.id === productId
      );

      if (!currentProduct || currentProduct.stock <= 0) {
        removeFromCart(productId);
        return;
      }

      const updatedQuantity = Math.min(
        Math.floor(quantity),
        currentProduct.stock
      );

      setCartItems((currentItems) =>
        currentItems.map((item) =>
          item.product.id === productId
            ? {
                product: currentProduct,
                quantity: updatedQuantity,
              }
            : item
        )
      );
    },
    [products, removeFromCart]
  );

  // Clear cart after order placement.
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // Calculate cart totals.
  const cartCount = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      ),
    [cartItems]
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total + item.product.price * item.quantity,
        0
      ),
    [cartItems]
  );

  const contextValue = useMemo(
    () => ({
      cartItems,
      cartCount,
      subtotal,
      isLoaded,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [
      cartItems,
      cartCount,
      subtotal,
      isLoaded,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
    ]
  );

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
