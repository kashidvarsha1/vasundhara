
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { products as initialProducts } from "@/data/products";
import type { Product } from "@/data/products";

type InventoryContextType = {
  products: Product[];
  isLoaded: boolean;
  updateStock: (productId: number, stock: number) => void;
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: number) => void;
};

const InventoryContext = createContext<InventoryContextType | undefined>(
  undefined
);

const STORAGE_KEY = "vasundhara_inventory";

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved inventory from localStorage.
  useEffect(() => {
    try {
      const savedInventory = localStorage.getItem(STORAGE_KEY);

      if (savedInventory) {
        const parsedInventory: unknown = JSON.parse(savedInventory);

        if (Array.isArray(parsedInventory)) {
          setProducts(parsedInventory as Product[]);
        }
      }
    } catch (error) {
      console.error("Unable to load inventory:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save inventory whenever it changes.
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch (error) {
      console.error("Unable to save inventory:", error);
    }
  }, [products, isLoaded]);

  function updateStock(productId: number, stock: number) {
    if (!Number.isInteger(stock) || stock < 0) return;

    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === productId ? { ...product, stock } : product
      )
    );
  }

  function addProduct(product: Omit<Product, "id">) {
    const newProduct: Product = {
      ...product,
      id: Date.now(),
    };

    setProducts((currentProducts) => [...currentProducts, newProduct]);
  }

  function updateProduct(updatedProduct: Product) {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product
      )
    );
  }

  function deleteProduct(productId: number) {
    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== productId)
    );
  }

  return (
    <InventoryContext.Provider
      value={{
        products,
        isLoaded,
        updateStock,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const context = useContext(InventoryContext);

  if (!context) {
    throw new Error("useInventory must be used inside InventoryProvider");
  }

  return context;
}
