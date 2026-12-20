
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase/client";

type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

type Order = {
  id: string;
  customer: string;
  email: string;
  product: string;
  date: string;
  amount: number;
  status: OrderStatus;
};

type DatabaseOrder = {
  id: string;
  order_number: string;
  customer_name: string;
  email: string;
  order_status: string;
  total_amount: number | string;
  created_at: string;
  order_items: {
    product_name: string;
    quantity: number;
  }[];
};

const statuses: OrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function databaseStatusToUI(status: string): OrderStatus {
  switch (status.toLowerCase()) {
    case "processing":
      return "Processing";
    case "shipped":
      return "Shipped";
    case "delivered":
      return "Delivered";
    case "cancelled":
      return "Cancelled";
    case "pending":
    case "placed":
    default:
      return "Pending";
  }
}

function uiStatusToDatabase(status: OrderStatus) {
  switch (status) {
    case "Pending":
      return "placed";
    case "Processing":
      return "processing";
    case "Shipped":
      return "shipped";
    case "Delivered":
      return "delivered";
    case "Cancelled":
      return "cancelled";
  }
}

function statusStyle(status: OrderStatus) {
  switch (status) {
    case "Delivered":
      return "border-[#B9D5C2] bg-[#EFF6F0] text-[#416C4D]";
    case "Shipped":
      return "border-[#C5D5E5] bg-[#F0F5FA] text-[#486B8C]";
    case "Processing":
      return "border-[#E7D5AE] bg-[#FBF6EA] text-[#94702E]";
    case "Cancelled":
      return "border-[#E5C5C5] bg-[#FAF0F0] text-[#984848]";
    default:
      return "border-[#E9DCC5] bg-[#F8F3E9] text-[#80643A]";
  }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingOrder, setUpdatingOrder] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const { data, error: fetchError } = await supabase
        .from("orders")
        .select(`
          id,
          order_number,
          customer_name,
          email,
          order_status,
          total_amount,
          created_at,
          order_items (
            product_name,
            quantity
          )
        `)
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      const mappedOrders: Order[] = (
        (data ?? []) as unknown as DatabaseOrder[]
      ).map((order) => {
        const items = order.order_items ?? [];

        const productNames = items.map((item) => {
          return `${item.product_name} × ${item.quantity}`;
        });

        return {
          id: order.order_number,
          customer: order.customer_name,
          email: order.email,
          product: productNames.join(", ") || "Product unavailable",
          date: formatDate(order.created_at),
          amount: Number(order.total_amount),
          status: databaseStatusToUI(order.order_status),
        };
      });

      setOrders(mappedOrders);
    } catch (err) {
      console.error("Unable to fetch admin orders:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load orders. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        `${order.id} ${order.customer} ${order.email} ${order.product}`
          .toLowerCase()
          .includes(searchText);

      const matchesFilter =
        filter === "All" || order.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [orders, search, filter]);

  async function updateStatus(
    orderNumber: string,
    newStatus: OrderStatus
  ) {
    const currentOrder = orders.find(
      (order) => order.id === orderNumber
    );

    if (!currentOrder || updatingOrder) return;

    setUpdatingOrder(orderNumber);
    setError(null);

    try {
      const { error: updateError } = await supabase
        .from("orders")
        .update({
          order_status: uiStatusToDatabase(newStatus),
        })
        .eq("order_number", orderNumber);

      if (updateError) throw updateError;

      setOrders((current) =>
        current.map((order) =>
          order.id === orderNumber
            ? { ...order, status: newStatus }
            : order
        )
      );
    } catch (err) {
      console.error("Unable to update order status:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to update order status."
      );
    } finally {
      setUpdatingOrder(null);
    }
  }

  const totalRevenue = orders
    .filter((order) => order.status === "Delivered")
    .reduce((total, order) => total + order.amount, 0);

  const pendingCount = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const processingCount = orders.filter(
    (order) => order.status === "Processing"
  ).length;

  const shippedCount = orders.filter(
    (order) => order.status === "Shipped"
  ).length;

  const deliveredCount = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  const cancelledCount = orders.filter(
    (order) => order.status === "Cancelled"
  ).length;

  const summaryCards = [
    {
      label: "TOTAL ORDERS",
      value: orders.length.toString().padStart(2, "0"),
      note: "Orders received",
      color: "text-[#542B31]",
    },
    {
      label: "PENDING ORDERS",
      value: pendingCount.toString().padStart(2, "0"),
      note: "Awaiting confirmation",
      color: "text-[#94702E]",
    },
    {
      label: "SHIPPED ORDERS",
      value: shippedCount.toString().padStart(2, "0"),
      note: "In transit",
      color: "text-[#486B8C]",
    },
    {
      label: "DELIVERED VALUE",
      value: formatCurrency(totalRevenue),
      note: "Delivered orders only",
      color: "text-[#416C4D]",
    },
  ];

  return (
    <main className="min-h-screen min-w-0 bg-[#F7F2E9] px-4 py-7 text-[#292820] sm:px-7 sm:py-9 lg:px-10 xl:px-12">
      <div className="mx-auto max-w-[1440px]">
        <header className="flex flex-col gap-5 border-b border-[#B89A65]/30 pb-7 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
          <div>
            <p className="text-[9px] tracking-[0.28em] text-[#B89A65] sm:text-[10px]">
              VASUNDHARA / ADMINISTRATION
            </p>

            <h1 className="mt-3 font-serif text-3xl leading-tight text-[#542B31] sm:text-4xl lg:text-5xl">
              Order Management
            </h1>

            <p className="mt-2 max-w-lg text-xs leading-6 text-[#292820]/55 sm:text-sm">
              Review customer orders, monitor fulfilment and manage
              order progress.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadOrders()}
            disabled={isLoading}
            className="inline-flex items-center justify-center gap-2 border border-[#B89A65]/50 bg-white px-5 py-3 text-[10px] tracking-[0.15em] text-[#542B31] transition hover:bg-[#FDFCF9] disabled:opacity-50"
          >
            <span>{isLoading ? "LOADING..." : "↻ REFRESH ORDERS"}</span>
          </button>
        </header>

        {error && (
          <div className="mt-6 border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-800">
            <p className="font-medium">Something went wrong</p>
            <p className="mt-1 break-words">{error}</p>
            <p className="mt-2 text-xs">
              Check Supabase permissions and try refreshing.
            </p>
          </div>
        )}

        <section
          aria-label="Order statistics"
          className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:gap-4 xl:grid-cols-4"
        >
          {summaryCards.map((card) => (
            <article
              key={card.label}
              className="relative min-w-0 overflow-hidden border border-[#E9E1D5] bg-white p-4 sm:p-5 lg:p-6"
            >
              <div className="absolute left-0 top-0 h-[2px] w-10 bg-[#B89A65]" />

              <p className="text-[8px] tracking-[0.14em] text-[#292820]/50 sm:text-[9px] sm:tracking-[0.18em]">
                {card.label}
              </p>

              <p className={`mt-4 break-words font-serif text-2xl sm:mt-5 sm:text-3xl ${card.color}`}>
                {card.value}
              </p>

              <p className="mt-2 text-[9px] text-[#292820]/45 sm:text-[10px]">
                {card.note}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-8 border border-[#E9E1D5] bg-white p-4 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[9px] tracking-[0.2em] text-[#B89A65]">
                ORDER OVERVIEW
              </p>

              <h2 className="mt-1 font-serif text-xl text-[#542B31]">
                Fulfilment Status
              </h2>
            </div>

            <p className="text-[10px] text-[#292820]/45">
              {orders.length} total orders
            </p>
          </div>

          <div className="mt-5 flex h-2.5 w-full overflow-hidden bg-[#F7F2E9]">
            {orders.length > 0 && (
              <>
                <div
                  className="bg-[#B89A65]"
                  style={{ width: `${(pendingCount / orders.length) * 100}%` }}
                />
                <div
                  className="bg-[#D8B66D]"
                  style={{ width: `${(processingCount / orders.length) * 100}%` }}
                />
                <div
                  className="bg-[#86A4C1]"
                  style={{ width: `${(shippedCount / orders.length) * 100}%` }}
                />
                <div
                  className="bg-[#8EAD91]"
                  style={{ width: `${(deliveredCount / orders.length) * 100}%` }}
                />
                <div
                  className="bg-[#C58A8A]"
                  style={{ width: `${(cancelledCount / orders.length) * 100}%` }}
                />
              </>
            )}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { label: "Pending", count: pendingCount, color: "bg-[#B89A65]" },
              { label: "Processing", count: processingCount, color: "bg-[#D8B66D]" },
              { label: "Shipped", count: shippedCount, color: "bg-[#86A4C1]" },
              { label: "Delivered", count: deliveredCount, color: "bg-[#8EAD91]" },
              { label: "Cancelled", count: cancelledCount, color: "bg-[#C58A8A]" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${item.color}`} />
                <span className="text-[10px] text-[#292820]/60">
                  {item.label}
                </span>
                <span className="ml-auto text-xs font-medium text-[#542B31]">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-9 sm:mt-12">
          <div className="mb-5">
            <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
              CUSTOMER ACTIVITY
            </p>

            <h2 className="mt-2 font-serif text-2xl text-[#542B31] sm:text-3xl">
              All Orders
            </h2>
          </div>

          <div className="mb-5 flex flex-col gap-3 border border-[#E9E1D5] bg-white p-3 sm:flex-row sm:items-center sm:p-4">
            <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-[18px] w-[18px] shrink-0 text-[#B89A65]"
              >
                <circle
                  cx="10.8"
                  cy="10.8"
                  r="6.8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="m16 16 4.2 4.2"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search order ID, customer or product..."
                aria-label="Search orders"
                className="min-w-0 w-full bg-transparent py-2 text-xs outline-none placeholder:text-[#292820]/35 sm:text-sm"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="shrink-0 text-[10px] tracking-wider text-[#542B31] hover:text-[#B89A65]"
                >
                  CLEAR
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 border-t border-[#E9E1D5] pt-3 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
              <label
                htmlFor="order-filter"
                className="shrink-0 text-[9px] tracking-[0.12em] text-[#292820]/45"
              >
                STATUS
              </label>

              <select
                id="order-filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="min-w-0 flex-1 bg-transparent py-2 text-xs text-[#542B31] outline-none sm:w-36 sm:flex-none"
              >
                <option value="All">All Orders</option>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-hidden border border-[#E9E1D5] bg-white">
            <div className="flex flex-col gap-1 border-b border-[#E9E1D5] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
              <div>
                <h3 className="font-serif text-xl text-[#542B31] sm:text-2xl">
                  Order Records
                </h3>

                <p className="mt-1 text-[10px] text-[#292820]/45">
                  Showing {filteredOrders.length} of {orders.length} orders
                </p>
              </div>

              {(search || filter !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setFilter("All");
                  }}
                  className="self-start text-[9px] tracking-[0.14em] text-[#542B31] underline underline-offset-4 hover:text-[#B89A65] sm:self-auto"
                >
                  CLEAR FILTERS
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="px-5 py-16 text-center">
                <p className="font-serif text-xl text-[#542B31]">
                  Loading orders...
                </p>
                <p className="mt-2 text-xs text-[#292820]/50">
                  Fetching the latest orders from your store.
                </p>
              </div>
            ) : filteredOrders.length === 0 ? (
              <div className="px-5 py-16 text-center sm:py-20">
                <p className="font-serif text-2xl text-[#542B31]">
                  No orders found
                </p>

                <p className="mt-2 text-xs text-[#292820]/50">
                  {orders.length === 0
                    ? "New customer orders will appear here."
                    : "Try another search term or status filter."}
                </p>
              </div>
            ) : (
              <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[900px] text-left">
                  <thead>
                    <tr className="border-b border-[#E9E1D5] bg-[#FDFCF9] text-[9px] tracking-[0.15em] text-[#292820]/50">
                      <th className="px-5 py-4 font-normal sm:px-6">ORDER ID</th>
                      <th className="px-5 py-4 font-normal sm:px-6">CUSTOMER</th>
                      <th className="px-5 py-4 font-normal sm:px-6">PRODUCT</th>
                      <th className="px-5 py-4 font-normal sm:px-6">DATE</th>
                      <th className="px-5 py-4 font-normal sm:px-6">AMOUNT</th>
                      <th className="px-5 py-4 font-normal sm:px-6">ORDER STATUS</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E9E1D5]">
                    {filteredOrders.map((order) => (
                      <tr
                        key={order.id}
                        className="transition hover:bg-[#FDFCF9]"
                      >
                        <td className="whitespace-nowrap px-5 py-5 text-xs font-medium text-[#542B31] sm:px-6">
                          {order.id}
                        </td>

                        <td className="px-5 py-5 sm:px-6">
                          <p className="whitespace-nowrap text-xs text-[#292820]">
                            {order.customer}
                          </p>
                          <p className="mt-1 whitespace-nowrap text-[10px] text-[#292820]/45">
                            {order.email}
                          </p>
                        </td>

                        <td className="max-w-[210px] px-5 py-5 text-xs leading-5 text-[#292820]/75 sm:px-6">
                          {order.product}
                        </td>

                        <td className="whitespace-nowrap px-5 py-5 text-[10px] text-[#292820]/55 sm:px-6">
                          {order.date}
                        </td>

                        <td className="whitespace-nowrap px-5 py-5 text-xs font-medium text-[#542B31] sm:px-6">
                          {formatCurrency(order.amount)}
                        </td>

                        <td className="px-5 py-5 sm:px-6">
                          <div className="flex flex-col items-start gap-2">
                            <span
                              className={`inline-flex items-center border px-3 py-1.5 text-[9px] tracking-wide ${statusStyle(order.status)}`}
                            >
                              {order.status}
                            </span>

                            <select
                              value={order.status}
                              disabled={updatingOrder === order.id}
                              onChange={(e) =>
                                void updateStatus(
                                  order.id,
                                  e.target.value as OrderStatus
                                )
                              }
                              className="max-w-36 border border-[#E9E1D5] bg-white px-2 py-2 text-[10px] text-[#542B31] outline-none transition focus:border-[#B89A65] disabled:opacity-50"
                              aria-label={`Update status for ${order.id}`}
                            >
                              {statuses.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>

                            {updatingOrder === order.id && (
                              <span className="text-[9px] text-[#94702E]">
                                Saving...
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {filteredOrders.length > 0 && (
              <div className="border-t border-[#E9E1D5] px-4 py-3 sm:px-6">
                <p className="text-[9px] text-[#292820]/40">
                  Scroll horizontally to view all order details.
                </p>
              </div>
            )}
          </div>
        </section>

        <footer className="mt-7 border-t border-[#B89A65]/25 pt-5 sm:mt-9">
          <p className="text-center text-[9px] leading-6 text-[#292820]/45 sm:text-[10px]">
            PORTFOLIO DEMONSTRATION · CUSTOMER ORDERS ARE STORED IN SUPABASE.
            NO REAL PAYMENTS OR DELIVERIES ARE CONNECTED.
          </p>
        </footer>
      </div>
    </main>
  );
}
