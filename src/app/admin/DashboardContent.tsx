
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useInventory } from "@/context/InventoryContext";
import { supabase } from "@/lib/supabase/client";

type OrderItem = {
  product_name: string;
  quantity: number;
};

type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  email: string;
  total_amount: number | string;
  order_status: string;
  created_at: string;
  order_items: OrderItem[] | null;
};

const statusStyles: Record<string, string> = {
  delivered: "bg-[#E7EEE5] text-[#456348]",
  shipped: "bg-[#E7EEE5] text-[#456348]",
  processing: "bg-[#F5EBDD] text-[#946B35]",
  placed: "bg-[#F0E6E7] text-[#87535A]",
  cancelled: "bg-[#EEE8E5] text-[#795D55]",
};

const statusLabels: Record<string, string> = {
  delivered: "Delivered",
  shipped: "Shipped",
  processing: "Processing",
  placed: "Pending",
  cancelled: "Cancelled",
};

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
}

function formatDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

export default function AdminDashboard() {
  const { products, isLoaded } = useInventory();

  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");

  // Fetch actual orders from Supabase.
  useEffect(() => {
    let isActive = true;

    async function fetchOrders() {
      setOrdersLoading(true);
      setOrdersError("");

      const { data, error } = await supabase
        .from("orders")
        .select(`
          id,
          order_number,
          customer_name,
          email,
          total_amount,
          order_status,
          created_at,
          order_items (
            product_name,
            quantity
          )
        `)
        .order("created_at", { ascending: false });

      if (!isActive) return;

      if (error) {
        console.error("Unable to fetch dashboard orders:", error);
        setOrdersError("Unable to load order statistics.");
        setOrders([]);
      } else {
        setOrders((data ?? []) as Order[]);
      }

      setOrdersLoading(false);
    }

    fetchOrders();

    return () => {
      isActive = false;
    };
  }, []);

  // Inventory calculations.
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + Math.max(0, product.stock),
    0
  );

  const lowStockProducts = products.filter(
    (product) =>
      product.stock > 0 &&
      product.stock <= product.lowStockThreshold
  ).length;

  const outOfStockProducts = products.filter(
    (product) => product.stock <= 0
  ).length;

  const healthyProducts = products.filter(
    (product) =>
      product.stock > product.lowStockThreshold
  ).length;

  const stockPercentage = (count: number) =>
    totalProducts > 0 ? (count / totalProducts) * 100 : 0;

  // Order and business calculations.
  const totalOrders = orders.length;

  const totalRevenue = orders.reduce((total, order) => {
    if (order.order_status?.toLowerCase() === "cancelled") {
      return total;
    }

    return total + (Number(order.total_amount) || 0);
  }, 0);

  const totalCustomers = useMemo(() => {
    const uniqueEmails = new Set(
      orders
        .map((order) => order.email?.trim().toLowerCase())
        .filter(Boolean)
    );

    return uniqueEmails.size;
  }, [orders]);

  const businessStats = [
    {
      label: "TOTAL ORDERS",
      value: ordersLoading ? "—" : String(totalOrders),
      note: "All recorded orders",
      href: "/admin/orders",
      accent: "01",
    },
    {
      label: "TOTAL REVENUE",
      value: ordersLoading ? "—" : formatCurrency(totalRevenue),
      note: "Excluding cancelled orders",
      href: "/admin/orders",
      accent: "02",
    },
    {
      label: "TOTAL CUSTOMERS",
      value: ordersLoading ? "—" : String(totalCustomers).padStart(2, "0"),
      note: "Unique customer emails",
      href: "/admin/customers",
      accent: "03",
    },
  ];

  const inventoryStats = [
    {
      label: "TOTAL PRODUCTS",
      value: String(totalProducts).padStart(2, "0"),
      note: "Products in your catalogue",
      accent: "01",
    },
    {
      label: "TOTAL STOCK UNITS",
      value: String(totalStock),
      note: "Units across all products",
      accent: "02",
    },
    {
      label: "LOW STOCK PRODUCTS",
      value: String(lowStockProducts).padStart(2, "0"),
      note: "Products needing attention",
      accent: "03",
    },
    {
      label: "OUT OF STOCK",
      value: String(outOfStockProducts).padStart(2, "0"),
      note: "Currently unavailable",
      accent: "04",
    },
  ];

  const recentOrders = orders.slice(0, 5);

  return (
    <main className="min-h-screen min-w-0 bg-[#F7F2E9] px-4 py-7 text-[#292820] sm:px-7 sm:py-9 lg:px-10 lg:py-10">

      {/* Dashboard Header */}
      <header className="flex flex-col gap-5 border-b border-[#B89A65]/30 pb-7 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
        <div>
          <p className="text-[9px] font-medium tracking-[0.28em] text-[#B89A65]">
            VASUNDHARA / ADMINISTRATION
          </p>

          <h1 className="mt-3 font-serif text-4xl leading-tight text-[#542B31] sm:text-5xl">
            Dashboard
          </h1>

          <p className="mt-2 text-xs tracking-wide text-[#292820]/50">
            An overview of your store.
          </p>
        </div>

        <div className="flex items-center gap-3 border-t border-[#B89A65]/20 pt-4 sm:border-0 sm:pt-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B89A65]/50 bg-white/60 font-serif text-lg text-[#542B31]">
            A
          </div>

          <div>
            <p className="font-serif text-lg text-[#542B31]">
              Administrator
            </p>
            <p className="mt-0.5 text-[9px] tracking-[0.16em] text-[#292820]/45">
              ADMIN ACCOUNT
            </p>
          </div>
        </div>
      </header>

      {/* Welcome */}
      <section className="mt-8 sm:mt-10">
        <p className="text-[9px] font-medium tracking-[0.22em] text-[#B89A65]">
          YOUR STORE AT A GLANCE
        </p>

        <h2 className="mt-2 font-serif text-2xl text-[#542B31] sm:text-3xl">
          Welcome back.
        </h2>

        <p className="mt-2 max-w-lg text-xs leading-6 text-[#292820]/55">
          Monitor your store performance, customer activity and
          inventory from one place.
        </p>
      </section>

      {/* Business Statistics */}
      <section className="mt-7 sm:mt-9">
        <div className="mb-4">
          <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
            BUSINESS PERFORMANCE
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3 sm:gap-4">
          {businessStats.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="group relative flex min-h-[155px] min-w-0 flex-col justify-between overflow-hidden border border-[#B89A65]/30 bg-white/65 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B89A65] hover:bg-white sm:min-h-[175px] sm:p-5 lg:p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[9px] font-medium tracking-[0.16em] text-[#292820]/55">
                  {stat.label}
                </p>

                <span className="font-serif text-sm text-[#B89A65]/70">
                  {stat.accent}
                </span>
              </div>

              <div>
                <p className="break-words font-serif text-3xl text-[#542B31] sm:text-4xl">
                  {stat.value}
                </p>

                <p className="mt-2 text-[9px] leading-4 text-[#292820]/45 sm:text-[10px]">
                  {stat.note}
                </p>
              </div>

              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B89A65] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {ordersError && (
          <p className="mt-3 text-xs text-[#925C62]">
            {ordersError} Check your admin access and refresh the page.
          </p>
        )}
      </section>

      {/* Inventory Statistics */}
      <section className="mt-9 sm:mt-11">
        <div className="mb-4">
          <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
            INVENTORY PERFORMANCE
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {inventoryStats.map((stat) => (
            <Link
              key={stat.label}
              href="/admin/products"
              className="group relative flex min-h-[155px] min-w-0 flex-col justify-between overflow-hidden border border-[#B89A65]/30 bg-white/65 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B89A65] hover:bg-white sm:min-h-[175px] sm:p-5 lg:p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="max-w-[130px] text-[8px] font-medium leading-4 tracking-[0.14em] text-[#292820]/55 sm:text-[9px] sm:tracking-[0.18em]">
                  {stat.label}
                </p>

                <span className="font-serif text-sm text-[#B89A65]/70">
                  {stat.accent}
                </span>
              </div>

              <div>
                <p className="font-serif text-3xl text-[#542B31] sm:text-4xl">
                  {isLoaded ? stat.value : "—"}
                </p>

                <p className="mt-2 text-[9px] leading-4 text-[#292820]/45 sm:text-[10px]">
                  {stat.note}
                </p>
              </div>

              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#B89A65] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>
      </section>

      {/* Inventory Overview */}
      <section className="mt-8 border border-[#B89A65]/30 bg-white/45 p-5 sm:mt-10 sm:p-7">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
              STOCK MANAGEMENT
            </p>

            <h2 className="mt-2 font-serif text-2xl text-[#542B31] sm:text-3xl">
              Inventory Overview
            </h2>
          </div>

          <Link
            href="/admin/products"
            className="self-start text-[9px] font-medium tracking-[0.14em] text-[#542B31] underline underline-offset-4 transition hover:text-[#B89A65] sm:self-auto"
          >
            MANAGE INVENTORY →
          </Link>
        </div>

        {isLoaded ? (
          <>
            <div className="mt-7 flex h-2.5 w-full overflow-hidden bg-[#E9E1D5]">
              {healthyProducts > 0 && (
                <div
                  className="h-full bg-[#71856D] transition-all"
                  style={{
                    width: `${stockPercentage(healthyProducts)}%`,
                  }}
                />
              )}

              {lowStockProducts > 0 && (
                <div
                  className="h-full bg-[#C49A5A] transition-all"
                  style={{
                    width: `${stockPercentage(lowStockProducts)}%`,
                  }}
                />
              )}

              {outOfStockProducts > 0 && (
                <div
                  className="h-full bg-[#925C62] transition-all"
                  style={{
                    width: `${stockPercentage(outOfStockProducts)}%`,
                  }}
                />
              )}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div>
                <span className="flex items-center gap-1.5 text-[9px] text-[#292820]/55 sm:text-[10px]">
                  <span className="h-2 w-2 rounded-full bg-[#71856D]" />
                  Healthy
                </span>

                <p className="mt-2 font-serif text-2xl text-[#542B31]">
                  {healthyProducts}
                </p>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-[9px] text-[#292820]/55 sm:text-[10px]">
                  <span className="h-2 w-2 rounded-full bg-[#C49A5A]" />
                  Low stock
                </span>

                <p className="mt-2 font-serif text-2xl text-[#542B31]">
                  {lowStockProducts}
                </p>
              </div>

              <div>
                <span className="flex items-center gap-1.5 text-[9px] text-[#292820]/55 sm:text-[10px]">
                  <span className="h-2 w-2 rounded-full bg-[#925C62]" />
                  Out of stock
                </span>

                <p className="mt-2 font-serif text-2xl text-[#542B31]">
                  {outOfStockProducts}
                </p>
              </div>
            </div>
          </>
        ) : (
          <p className="mt-7 text-xs text-[#292820]/50">
            Loading inventory overview...
          </p>
        )}
      </section>

      {/* Recent Orders */}
      <section className="mt-8 overflow-hidden border border-[#B89A65]/30 bg-white/35 sm:mt-10">
        <div className="flex flex-col gap-3 border-b border-[#B89A65]/25 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-6">
          <div>
            <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
              STORE ACTIVITY
            </p>

            <h2 className="mt-2 font-serif text-2xl text-[#542B31] sm:text-3xl">
              Recent Orders
            </h2>

            <p className="mt-1.5 text-[10px] text-[#292820]/45">
              Latest orders from your store
            </p>
          </div>

          <Link
            href="/admin/orders"
            className="self-start text-[9px] font-medium tracking-[0.14em] text-[#542B31] underline underline-offset-4 transition hover:text-[#B89A65] sm:self-auto"
          >
            VIEW ALL ORDERS →
          </Link>
        </div>

        {ordersLoading ? (
          <div className="px-5 py-12 text-center text-xs text-[#292820]/50">
            Loading recent orders...
          </div>
        ) : ordersError ? (
          <div className="px-5 py-12 text-center text-xs text-[#925C62]">
            Unable to display recent orders.
          </div>
        ) : recentOrders.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <p className="font-serif text-xl text-[#542B31]">
              No orders yet
            </p>
            <p className="mt-2 text-xs text-[#292820]/50">
              New customer orders will appear here.
            </p>
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-b border-[#B89A65]/20 bg-[#F7F2E9]/60 text-[9px] tracking-[0.15em] text-[#292820]/50">
                  <th className="px-5 py-4 font-medium sm:px-6">
                    ORDER ID
                  </th>
                  <th className="px-5 py-4 font-medium sm:px-6">
                    CUSTOMER
                  </th>
                  <th className="px-5 py-4 font-medium sm:px-6">
                    PRODUCT
                  </th>
                  <th className="px-5 py-4 font-medium sm:px-6">
                    AMOUNT
                  </th>
                  <th className="px-5 py-4 font-medium sm:px-6">
                    STATUS
                  </th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => {
                  const status = order.order_status?.toLowerCase() || "placed";

                  const productNames =
                    order.order_items
                      ?.map(
                        (item) =>
                          `${item.product_name} × ${item.quantity}`
                      )
                      .join(", ") || "Product details unavailable";

                  return (
                    <tr
                      key={order.id}
                      className="border-b border-[#B89A65]/15 text-xs transition-colors last:border-0 hover:bg-white/70"
                    >
                      <td className="whitespace-nowrap px-5 py-5 font-medium text-[#542B31] sm:px-6">
                        {order.order_number}
                        <p className="mt-1 text-[9px] font-normal text-[#292820]/40">
                          {formatDate(order.created_at)}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-5 text-[#292820]/80 sm:px-6">
                        {order.customer_name}
                      </td>

                      <td className="max-w-[220px] px-5 py-5 text-[#292820]/70 sm:px-6">
                        <p className="line-clamp-2">
                          {productNames}
                        </p>
                      </td>

                      <td className="whitespace-nowrap px-5 py-5 font-medium text-[#542B31] sm:px-6">
                        {formatCurrency(Number(order.total_amount) || 0)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-5 sm:px-6">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[9px] font-medium ${
                            statusStyles[status] ||
                            "bg-[#EEE8E5] text-[#795D55]"
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {statusLabels[status] || status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <p className="border-t border-[#B89A65]/20 px-4 py-3 text-[9px] text-[#292820]/40 sm:px-6">
          Showing the five most recent database orders.
        </p>
      </section>

      {/* Portfolio Disclosure */}
      <footer className="mx-auto mt-8 max-w-2xl text-center">
        <p className="text-[9px] leading-5 text-[#292820]/45 sm:text-[10px] sm:leading-6">
          Portfolio demonstration — dashboard statistics are generated
          from your current Supabase inventory and order records.
          No online payment has been collected for demo COD orders.
        </p>
      </footer>
    </main>
  );
}
