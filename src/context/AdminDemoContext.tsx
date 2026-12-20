
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Product } from "@/data/products";
import {
  createDemoOrders,
  createDemoProducts,
  type DemoOrder,
  type OrderStatus,
} from "@/data/adminDemoData";

type NewProduct = Omit<Product, "id">;

type AdminDemoContextType = {
  products: Product[];
  orders: DemoOrder[];
  updateStock: (productId: string, stock: number) => void;
  addProduct: (product: NewProduct) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  updateOrderStatus: (
    orderId: string,
    status: OrderStatus
  ) => void;
};

const AdminDemoContext = createContext<
  AdminDemoContextType | undefined
>(undefined);

export function AdminDemoProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [products, setProducts] = useState<Product[]>(
    createDemoProducts
  );

  const [orders, setOrders] = useState<DemoOrder[]>(
    createDemoOrders
  );

  const updateStock = useCallback(
    (productId: string, stock: number) => {
      setProducts((current) =>
        current.map((product) =>
          product.id === productId
            ? { ...product, stock }
            : product
        )
      );
    },
    []
  );

  const addProduct = useCallback((product: NewProduct) => {
    const newProduct: Product = {
      ...product,
      id: `demo-product-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 7)}`,
    };

    setProducts((current) => [newProduct, ...current]);
  }, []);

  const updateProduct = useCallback((updatedProduct: Product) => {
    setProducts((current) =>
      current.map((product) =>
        product.id === updatedProduct.id
          ? { ...updatedProduct }
          : product
      )
    );
  }, []);

  const deleteProduct = useCallback((productId: string) => {
    setProducts((current) =>
      current.filter((product) => product.id !== productId)
    );
  }, []);

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setOrders((current) =>
        current.map((order) => {
          if (order.id !== orderId) return order;

          if (order.order_status === status) return order;

          const timestamp = new Date().toISOString();

          const eventNote: Record<OrderStatus, string> = {
            Pending: "Order is awaiting confirmation.",
            Processing: "Order processing has started.",
            Shipped: "Order has been marked as shipped.",
            Delivered: "Order has been marked as delivered.",
            Cancelled: "Order has been cancelled.",
          };

          return {
            ...order,
            order_status: status,
            timeline: [
              ...order.timeline,
              {
                id: `${order.id}-event-${Date.now()}`,
                status,
                note: eventNote[status],
                created_at: timestamp,
              },
            ],
          };
        })
      );
    },
    []
  );

  const value = useMemo(
    () => ({
      products,
      orders,
      updateStock,
      addProduct,
      updateProduct,
      deleteProduct,
      updateOrderStatus,
    }),
    [
      products,
      orders,
      updateStock,
      addProduct,
      updateProduct,
      deleteProduct,
      updateOrderStatus,
    ]
  );

  return (
    <AdminDemoContext.Provider value={value}>
      {children}
    </AdminDemoContext.Provider>
  );
}

export function useAdminDemo() {
  const context = useContext(AdminDemoContext);

  if (!context) {
    throw new Error(
      "useAdminDemo must be used inside AdminDemoProvider."
    );
  }

  return context;
}
