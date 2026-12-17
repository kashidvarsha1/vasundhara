
"use client";

import {
  createContext,
  useContext,
  useEffect,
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
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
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
      typeof savedProduct.id !== "number" ||
      typeof savedQuantity !== "number" ||
      !Number.isFinite(savedQuantity)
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
      Math.max(1, Math.floor(savedQuantity)),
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

  // Load cart only after inventory has loaded.
  useEffect(() => {
    if (!inventoryLoaded) return;

    try {
      const savedCart = localStorage.getItem("vasundhara-cart");

      if (savedCart) {
        const parsedCart: unknown = JSON.parse(savedCart);

        setCartItems(validateCart(parsedCart, products));
      }
    } catch (error) {
      console.error("Unable to load cart:", error);
      localStorage.removeItem("vasundhara-cart");
      setCartItems([]);
    } finally {
      setIsLoaded(true);
    }
  }, [inventoryLoaded, products]);

  // Refresh cart product details whenever inventory changes.
  useEffect(() => {
    if (!isLoaded) return;

    setCartItems((currentItems) =>
      currentItems.reduce<CartItem[]>((updatedItems, item) => {
        const latestProduct = products.find(
          (product) => product.id === item.product.id
        );

        if (!latestProduct || latestProduct.stock <= 0) {
          return updatedItems;
        }

        updatedItems.push({
          product: latestProduct,
          quantity: Math.min(item.quantity, latestProduct.stock),
        });

        return updatedItems;
      }, [])
    );
  }, [products, isLoaded]);

  // Save cart whenever it changes.
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem("vasundhara-cart", JSON.stringify(cartItems));
    } catch (error) {
      console.error("Unable to save cart:", error);
    }
  }, [cartItems, isLoaded]);

  // Add product using the latest inventory data.
  const addToCart = (product: Product, quantity = 1) => {
    if (!Number.isFinite(quantity)) return;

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
          quantity: Math.min(requestedQuantity, currentProduct.stock),
        },
      ];
    });
  };

  // Remove product from cart.
  const removeFromCart = (productId: number) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.product.id !== productId)
    );
  };

  // Update quantity without exceeding current stock.
  const updateQuantity = (productId: number, quantity: number) => {
    if (!Number.isFinite(quantity) || quantity < 1) return;

    const currentProduct = products.find(
      (product) => product.id === productId
    );

    if (!currentProduct || currentProduct.stock <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.product.id === productId
          ? {
              product: currentProduct,
              quantity: Math.min(
                Math.floor(quantity),
                currentProduct.stock
              ),
            }
          : item
      )
    );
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
