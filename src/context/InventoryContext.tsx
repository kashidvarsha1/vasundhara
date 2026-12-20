
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/data/products";
import { supabase } from "@/lib/supabase/client";

type NewProduct = Omit<Product, "id">;

type InventoryContextType = {
  products: Product[];
  adminProducts: Product[];
  isLoaded: boolean;
  error: string | null;
  updateStock: (productId: string, stock: number) => Promise<void>;
  addProduct: (product: NewProduct) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
};

const InventoryContext = createContext<
  InventoryContextType | undefined
>(undefined);

function mapDatabaseProduct(item: any): Product {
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
    stock: Number(item.stock),
    lowStockThreshold: Number(item.low_stock_threshold),
    image: item.image_url ?? "",
    description: item.description ?? "",
    fabric: item.fabric ?? "",
    care: item.care ?? "",
    isActive: item.is_active,
  };
}

async function getCategoryId(categorySlug: string) {
  const { data, error } = await supabase
    .from("categories")
    .select("id")
    .eq("slug", categorySlug)
    .single();

  if (error) {
    throw new Error(`Unable to find product category: ${error.message}`);
  }

  return data.id;
}

function getProductPayload(product: Omit<Product, "id">) {
  return {
    name: product.name,
    slug: product.slug,
    price: product.price,
    category_id: null as string | null,
    stock: product.stock,
    low_stock_threshold: product.lowStockThreshold,
    image_url: product.image,
    description: product.description,
    fabric: product.fabric,
    care: product.care,
    is_active: product.isActive,
  };
}

export function InventoryProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [adminProducts, setAdminProducts] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadProducts() {
      setIsLoaded(false);
      setError(null);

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
            is_active,
            categories (
              name,
              slug
            )
          `)
          .order("created_at", { ascending: false });

        if (fetchError) throw fetchError;

        const mappedProducts = (data ?? []).map(mapDatabaseProduct);

        if (mounted) {
          setAdminProducts(mappedProducts);
          setProducts(
            mappedProducts.filter((product) => product.isActive)
          );
        }
      } catch (err) {
        console.error("Unable to fetch products:", err);

        if (mounted) {
          setProducts([]);
          setAdminProducts([]);
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load products."
          );
        }
      } finally {
        if (mounted) {
          setIsLoaded(true);
        }
      }
    }

    void loadProducts();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "INITIAL_SESSION") {
        void loadProducts();
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function updateStock(productId: string, stock: number) {
    if (!Number.isInteger(stock) || stock < 0) {
      throw new Error("Please enter a valid stock quantity.");
    }

    const { error } = await supabase
      .from("products")
      .update({ stock })
      .eq("id", productId);

    if (error) {
      throw new Error(`Unable to update stock: ${error.message}`);
    }

    setAdminProducts((current) =>
      current.map((product) =>
        product.id === productId
          ? { ...product, stock }
          : product
      )
    );

    setProducts((current) =>
      current.map((product) =>
        product.id === productId
          ? { ...product, stock }
          : product
      )
    );
  }

  async function addProduct(product: NewProduct) {
    const categoryId = await getCategoryId(product.category);
    const payload = getProductPayload(product);

    payload.category_id = categoryId;

    const { data, error } = await supabase
      .from("products")
      .insert(payload)
      .select("id")
      .single();

    if (error) {
      throw new Error(`Unable to add product: ${error.message}`);
    }

    const newProduct: Product = {
      ...product,
      id: data.id,
    };

    setAdminProducts((current) => [newProduct, ...current]);

    if (newProduct.isActive) {
      setProducts((current) => [newProduct, ...current]);
    }
  }

  async function updateProduct(updatedProduct: Product) {
    const categoryId = await getCategoryId(updatedProduct.category);
    const payload = getProductPayload(updatedProduct);

    payload.category_id = categoryId;

    const { error } = await supabase
      .from("products")
      .update(payload)
      .eq("id", updatedProduct.id);

    if (error) {
      throw new Error(`Unable to update product: ${error.message}`);
    }

    setAdminProducts((current) =>
      current.map((product) =>
        product.id === updatedProduct.id
          ? updatedProduct
          : product
      )
    );

    setProducts((current) => {
      if (!updatedProduct.isActive) {
        return current.filter(
          (product) => product.id !== updatedProduct.id
        );
      }

      const exists = current.some(
        (product) => product.id === updatedProduct.id
      );

      if (exists) {
        return current.map((product) =>
          product.id === updatedProduct.id
            ? updatedProduct
            : product
        );
      }

      return [updatedProduct, ...current];
    });
  }

  async function deleteProduct(productId: string) {
    const { error } = await supabase
      .from("products")
      .update({ is_active: false })
      .eq("id", productId);

    if (error) {
      throw new Error(`Unable to deactivate product: ${error.message}`);
    }

    setAdminProducts((current) =>
      current.map((product) =>
        product.id === productId
          ? { ...product, isActive: false }
          : product
      )
    );

    setProducts((current) =>
      current.filter((product) => product.id !== productId)
    );
  }

  return (
    <InventoryContext.Provider
      value={{
        products,
        adminProducts,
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
