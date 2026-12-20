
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

function validateCart(
  savedItems: unknown,
  currentProducts: Product[]
): CartItem[] {
  if (!Array.isArray(savedItems)) return [];

  return savedItems.reduce<CartItem[]>((validItems, item) => {
    if (
      !item ||
      typeof item !== "object" ||
      !("product" in item) ||
      !("quantity" in item)
    ) {
      return validItems;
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
      return validItems;
    }

    const currentProduct = currentProducts.find(
      (product) => product.id === savedProduct.id
    );

    if (!currentProduct || currentProduct.stock <= 0) {
      return validItems;
    }

    const quantity = Math.min(
      Math.floor(savedQuantity),
      currentProduct.stock
    );

    validItems.push({
      product: currentProduct,
      quantity,
    });

    return validItems;
  }, []);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { products, isLoaded: inventoryLoaded } = useInventory();

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const hasInitialized = useRef(false);

  // Load saved cart once after inventory has loaded.
  useEffect(() => {
    if (!inventoryLoaded || hasInitialized.current) return;

    hasInitialized.current = true;

    try {
      const savedCart = localStorage.getItem("vasundhara-cart");

      if (savedCart) {
        const parsedCart: unknown = JSON.parse(savedCart);

        setCartItems(validateCart(parsedCart, products));
      }
    } catch (error) {
      console.error("Unable to load cart:", error);

      try {
        localStorage.removeItem("vasundhara-cart");
      } catch (storageError) {
        console.error("Unable to clear saved cart:", storageError);
      }

      setCartItems([]);
    } finally {
      setIsLoaded(true);
    }
  }, [inventoryLoaded, products]);

  // Keep cart synchronized with the latest inventory.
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

  // Save cart whenever it changes.
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(
        "vasundhara-cart",
        JSON.stringify(cartItems)
      );
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }, [cartItems, isLoaded]);

  // Add product using the latest inventory data.
  const addToCart = (product: Product, quantity = 1) => {
    if (!inventoryLoaded || !isLoaded || !Number.isFinite(quantity)) {
      return;
    }

    const currentProduct = products.find(
      (item) => item.id === product.id
    );

    if (!currentProduct || currentProduct.stock <= 0) return;

    const requestedQuantity = Math.max(1, Math.floor(quantity));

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
  };

  // Remove product from cart.
  const removeFromCart = (productId: string) => {
    setCartItems((currentItems) =>
      currentItems.filter(
        (item) => item.product.id !== productId
      )
    );
  };

  // Update quantity without exceeding current stock.
  const updateQuantity = (productId: string, quantity: number) => {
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
  };

  // Clear cart after successful order placement.
  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        isLoaded,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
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
