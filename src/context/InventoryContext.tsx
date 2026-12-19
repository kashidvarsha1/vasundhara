
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/data/products";
import { products as sampleProducts } from "@/data/products";
import {
  GUEST_EMAIL,
} from "@/lib/supabase/admin";
import { supabase } from "@/lib/supabase/client";

type InventoryContextType = {
  products: Product[];
  isLoaded: boolean;
  error: string | null;
  updateStock: (productId: string, stock: number) => void;
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
};

const InventoryContext = createContext<
  InventoryContextType | undefined
>(undefined);

export function InventoryProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadProducts(email: string | null) {
      if (!mounted) return;

      setIsLoaded(false);
      setError(null);

      // Guest gets temporary sample data only.
      if (email?.toLowerCase() === GUEST_EMAIL.toLowerCase()) {
        setProducts(
          sampleProducts.map((product) => ({ ...product }))
        );
        setIsLoaded(true);
        return;
      }

      // Owner and public visitors load active products.
      try {
        const { data, error: fetchError } = await supabase
          .from("products")
          .select(`
            id,
            slug,
            name,
            price,
            stock,
            low_stock_threshold,
            image_url,
            description,
            fabric,
            care,
            categories (
              name,
              slug
            )
          `)
          .eq("is_active", true)
          .order("created_at", { ascending: false });

        if (fetchError) throw fetchError;

        const mappedProducts: Product[] = (data ?? []).map(
          (item) => {
            const category = Array.isArray(item.categories)
              ? item.categories[0]
              : item.categories;

            return {
              id: item.id,
              slug: item.slug,
              name: item.name,
              category: category?.slug ?? "",
              categoryName: category?.name?.toUpperCase() ?? "",
              price: Number(item.price),
              stock: item.stock,
              lowStockThreshold: item.low_stock_threshold,
              image: item.image_url,
              description: item.description ?? "",
              fabric: item.fabric ?? "",
              care: item.care ?? "",
            };
          }
        );

        if (mounted) setProducts(mappedProducts);
      } catch (err) {
        console.error("Unable to fetch products:", err);

        if (mounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load products."
          );
        }
      } finally {
        if (mounted) setIsLoaded(true);
      }
    }

    supabase.auth.getUser().then(({ data, error }) => {
      if (error) {
        console.error("Unable to identify current user:", error);
      }

      void loadProducts(data.user?.email ?? null);
    });

    const { data: authListener } =
      supabase.auth.onAuthStateChange((_event, session) => {
        void loadProducts(session?.user?.email ?? null);
      });

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  function updateStock(productId: string, stock: number) {
    if (!Number.isInteger(stock) || stock < 0) return;

    setProducts((current) =>
      current.map((product) =>
        product.id === productId ? { ...product, stock } : product
      )
    );
  }

  function addProduct(product: Omit<Product, "id">) {
    const newProduct: Product = {
      ...product,
      id: crypto.randomUUID(),
    };

    setProducts((current) => [...current, newProduct]);
  }

  function updateProduct(updatedProduct: Product) {
    setProducts((current) =>
      current.map((product) =>
        product.id === updatedProduct.id
          ? updatedProduct
          : product
      )
    );
  }

  function deleteProduct(productId: string) {
    setProducts((current) =>
      current.filter((product) => product.id !== productId)
    );
  }

  return (
    <InventoryContext.Provider
      value={{
        products,
        isLoaded,
        error,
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
    throw new Error(
      "useInventory must be used inside InventoryProvider"
    );
  }

  return context;
}
