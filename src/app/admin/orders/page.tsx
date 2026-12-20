
"use client";

import { useEffect, useMemo, useState } from "react";
import { useAdminDemo } from "@/context/AdminDemoContext";
import type { DemoOrder } from "@/data/adminDemoData";

type OrderStatus = DemoOrder["order_status"];

const statuses: OrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

function formatCurrency(amount: number) {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
}

function formatDate(date: string) {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Date unavailable";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(date: string) {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "Date unavailable";

  return parsed.toLocaleString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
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

function statusDot(status: OrderStatus) {
  switch (status) {
    case "Delivered":
      return "bg-[#729B78]";
    case "Shipped":
      return "bg-[#7899B8]";
    case "Processing":
      return "bg-[#C39A4D]";
    case "Cancelled":
      return "bg-[#BC7777]";
    default:
      return "bg-[#B89A65]";
  }
}

function paymentStyle(status: DemoOrder["payment_status"]) {
  switch (status) {
    case "Paid":
      return "border-[#B9D5C2] bg-[#EFF6F0] text-[#416C4D]";
    case "Refunded":
      return "border-[#C5D5E5] bg-[#F0F5FA] text-[#486B8C]";
    case "Failed":
      return "border-[#E5C5C5] bg-[#FAF0F0] text-[#984848]";
    default:
      return "border-[#E9DCC5] bg-[#F8F3E9] text-[#80643A]";
  }
}

function StatIcon({ type }: { type: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {type === "orders" && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M8 9h8M8 13h8M8 17h4" />
        </>
      )}

      {type === "pending" && (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 7v5l3 2" />
        </>
      )}

      {type === "shipped" && (
        <>
          <path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z" />
          <circle cx="7.5" cy="18" r="1.5" />
          <circle cx="17.5" cy="18" r="1.5" />
        </>
      )}

      {type === "revenue" && (
        <>
          <path d="M12 3v18M16 7.5c0-1.4-1.8-2.5-4-2.5S8 6.1 8 7.5 9.8 10 12 10s4 1.1 4 2.5-1.8 2.5-4 2.5-4-1.1-4-2.5" />
        </>
      )}
    </svg>
  );
}

function SectionDivider() {
  return <div className="h-px bg-[#E9E1D5]" />;
}

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useAdminDemo();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [updatingOrder, setUpdatingOrder] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder = useMemo(
    () => orders.find((order) => order.id === selectedOrderId) ?? null,
    [orders, selectedOrderId]
  );

  // Keep the page from scrolling behind the order dialog.
  // Escape closes the dialog.
  useEffect(() => {
    if (!selectedOrderId) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedOrderId(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedOrderId]);

  const mappedOrders = useMemo(() => {
    return orders.map((order) => {
      const productNames = order.order_items.map(
        (item) => `${item.product_name} × ${item.quantity}`
      );

      const searchableText = [
        order.order_number,
        order.customer_name,
        order.email,
        order.phone,
        order.tracking_number,
        ...order.order_items.flatMap((item) => [
          item.product_name,
          item.product_id,
          item.sku,
          item.category,
        ]),
      ]
        .filter(Boolean)
        .join(" ");

      return {
        id: order.order_number,
        customer: order.customer_name,
        email: order.email,
        product: productNames.join(", ") || "Product unavailable",
        date: formatDate(order.created_at),
        amount: Number(order.total_amount) || 0,
        status: order.order_status,
        originalId: order.id,
        searchableText: searchableText.toLowerCase(),
      };
    });
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return mappedOrders.filter((order) => {
      const matchesSearch =
        !searchText || order.searchableText.includes(searchText);

      const matchesFilter =
        filter === "All" || order.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [mappedOrders, search, filter]);

  const pendingCount = orders.filter(
    (order) => order.order_status === "Pending"
  ).length;

  const processingCount = orders.filter(
    (order) => order.order_status === "Processing"
  ).length;

  const shippedCount = orders.filter(
    (order) => order.order_status === "Shipped"
  ).length;

  const deliveredCount = orders.filter(
    (order) => order.order_status === "Delivered"
  ).length;

  const cancelledCount = orders.filter(
    (order) => order.order_status === "Cancelled"
  ).length;

  // Only delivered orders are counted in delivered value.
  const deliveredValue = orders
    .filter((order) => order.order_status === "Delivered")
    .reduce((total, order) => total + Number(order.total_amount || 0), 0);

  const summaryCards = [
    {
      label: "TOTAL ORDERS",
      value: mappedOrders.length.toString().padStart(2, "0"),
      note: "All orders received",
      type: "orders",
      color: "text-[#542B31]",
      iconBg: "bg-[#F5EDEA]",
    },
    {
      label: "AWAITING ACTION",
      value: pendingCount.toString().padStart(2, "0"),
      note: "Pending confirmation",
      type: "pending",
      color: "text-[#94702E]",
      iconBg: "bg-[#FBF5E9]",
    },
    {
      label: "IN TRANSIT",
      value: shippedCount.toString().padStart(2, "0"),
      note: "Orders being delivered",
      type: "shipped",
      color: "text-[#486B8C]",
      iconBg: "bg-[#EEF3F8]",
    },
    {
      label: "DELIVERED VALUE",
      value: formatCurrency(deliveredValue),
      note: "Value of delivered orders",
      type: "revenue",
      color: "text-[#416C4D]",
      iconBg: "bg-[#EFF6F0]",
    },
  ];

  function resetFilters() {
    setSearch("");
    setFilter("All");
  }

  function updateStatus(orderId: string, newStatus: OrderStatus) {
    if (updatingOrder) return;

    const currentOrder = orders.find((order) => order.id === orderId);

    if (!currentOrder || currentOrder.order_status === newStatus) return;

    setUpdatingOrder(orderId);
    setFeedback(null);

    try {
      updateOrderStatus(orderId, newStatus);

      setFeedback(
        `Order ${currentOrder.order_number} updated to ${newStatus}.`
      );
    } catch (error) {
      console.error("Unable to update demo order status:", error);

      setFeedback(
        error instanceof Error
          ? error.message
          : "Unable to update order status."
      );
    } finally {
      setUpdatingOrder(null);
    }
  }

  const statusBreakdown = [
    { label: "Pending", count: pendingCount, color: "bg-[#B89A65]" },
    { label: "Processing", count: processingCount, color: "bg-[#D8B66D]" },
    { label: "Shipped", count: shippedCount, color: "bg-[#86A4C1]" },
    { label: "Delivered", count: deliveredCount, color: "bg-[#8EAD91]" },
    { label: "Cancelled", count: cancelledCount, color: "bg-[#C58A8A]" },
  ];

  return (
    <main className="min-h-screen min-w-0 bg-[#F7F2E9] px-4 py-7 text-[#292820] sm:px-7 sm:py-9 lg:px-10 xl:px-12">
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <header className="flex flex-col gap-5 border-b border-[#B89A65]/30 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[9px] tracking-[0.28em] text-[#B89A65] sm:text-[10px]">
              VASUNDHARA / ADMINISTRATION
            </p>

            <h1 className="mt-3 font-serif text-3xl leading-tight text-[#542B31] sm:text-4xl lg:text-5xl">
              Order Management
            </h1>

            <p className="mt-2 max-w-lg text-xs leading-6 text-[#292820]/55 sm:text-sm">
              Manage customer orders, track fulfilment and keep every
              purchase moving smoothly.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              resetFilters();
              setFeedback("Order list view has been reset.");
            }}
            className="inline-flex items-center justify-center gap-2 border border-[#B89A65]/50 bg-white px-5 py-3 text-[10px] tracking-[0.15em] text-[#542B31] transition hover:border-[#542B31] hover:bg-[#FDFCF9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B89A65]"
          >
            <span className="text-base leading-none" aria-hidden="true">
              ↻
            </span>
            RESET VIEW
          </button>
        </header>

        {/* Demo notice */}
        <div className="mt-5 flex items-start gap-3 border border-[#B89A65]/30 bg-white/60 px-4 py-3">
          <span className="mt-0.5 text-[#B89A65]" aria-hidden="true">
            ⓘ
          </span>
          <p className="text-[10px] leading-5 text-[#542B31]/75">
            <strong className="font-medium tracking-wide">
              INTERACTIVE DEMO
            </strong>{" "}
            — These are fictional sample orders. Status changes are temporary
            and reset when you refresh the page.
          </p>
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 flex items-center justify-between gap-3 border border-[#B9D5C2] bg-[#EFF6F0] px-4 py-3 text-xs text-[#416C4D]"
          >
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              aria-label="Dismiss message"
              className="shrink-0 text-base"
            >
              ×
            </button>
          </div>
        )}

        {/* Statistics */}
        <section
          aria-label="Order statistics"
          className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:gap-4 xl:grid-cols-4"
        >
          {summaryCards.map((card) => (
            <article
              key={card.label}
              className="relative min-w-0 overflow-hidden border border-[#E9E1D5] bg-white p-4 sm:p-5 lg:p-6"
            >
              <div className="absolute left-0 top-0 h-[2px] w-12 bg-[#B89A65]" />

              <div className="flex items-center justify-between gap-2">
                <p className="text-[8px] tracking-[0.13em] text-[#292820]/50 sm:text-[9px] sm:tracking-[0.17em]">
                  {card.label}
                </p>

                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center ${card.iconBg} ${card.color}`}
                >
                  <StatIcon type={card.type} />
                </span>
              </div>

              <p
                className={`mt-4 break-words font-serif text-2xl sm:mt-5 sm:text-3xl ${card.color}`}
              >
                {card.value}
              </p>

              <p className="mt-2 text-[9px] text-[#292820]/45 sm:text-[10px]">
                {card.note}
              </p>
            </article>
          ))}
        </section>

        {/* Fulfilment overview */}
        <section
          aria-labelledby="fulfilment-heading"
          className="mt-8 border border-[#E9E1D5] bg-white p-4 sm:p-6"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[9px] tracking-[0.2em] text-[#B89A65]">
                ORDER OVERVIEW
              </p>

              <h2
                id="fulfilment-heading"
                className="mt-1 font-serif text-xl text-[#542B31] sm:text-2xl"
              >
                Fulfilment Overview
              </h2>
            </div>

            <p className="text-[10px] text-[#292820]/45">
              {mappedOrders.length} total orders
            </p>
          </div>

          {mappedOrders.length > 0 ? (
            <>
              <div
                className="mt-6 flex h-3 w-full overflow-hidden rounded-sm bg-[#F7F2E9]"
                role="img"
                aria-label={`Order status distribution: ${pendingCount} pending, ${processingCount} processing, ${shippedCount} shipped, ${deliveredCount} delivered, ${cancelledCount} cancelled.`}
              >
                {statusBreakdown.map((item) => (
                  <div
                    key={item.label}
                    className={`${item.color} transition-all`}
                    style={{
                      width: `${(item.count / mappedOrders.length) * 100}%`,
                    }}
                  />
                ))}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3 lg:grid-cols-5">
                {statusBreakdown.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${item.color}`}
                    />
                    <span className="text-[10px] text-[#292820]/60">
                      {item.label}
                    </span>
                    <span className="ml-auto text-xs font-medium text-[#542B31]">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="mt-6 border border-dashed border-[#E9E1D5] px-4 py-8 text-center text-xs text-[#292820]/50">
              Order status information will appear here when orders are available.
            </p>
          )}
        </section>

        {/* Orders */}
        <section className="mt-9 sm:mt-12">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
                CUSTOMER ACTIVITY
              </p>

              <h2 className="mt-2 font-serif text-2xl text-[#542B31] sm:text-3xl">
                All Orders
              </h2>
            </div>

            <p className="text-[10px] text-[#292820]/45">
              Manage and review every order
            </p>
          </div>

          {/* Search and filters */}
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
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search order, customer, product, SKU..."
                aria-label="Search orders by order ID, customer, phone, product, SKU or tracking number"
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
                onChange={(event) => setFilter(event.target.value)}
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

          {/* Order records */}
          <div className="overflow-hidden border border-[#E9E1D5] bg-white">
            <div className="flex flex-col gap-2 border-b border-[#E9E1D5] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
              <div>
                <h3 className="font-serif text-xl text-[#542B31] sm:text-2xl">
                  Order Records
                </h3>

                <p className="mt-1 text-[10px] text-[#292820]/45">
                  Showing {filteredOrders.length} of {mappedOrders.length} orders
                </p>
              </div>

              {(search || filter !== "All") && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="self-start text-[9px] tracking-[0.14em] text-[#542B31] underline underline-offset-4 hover:text-[#B89A65] sm:self-auto"
                >
                  CLEAR FILTERS
                </button>
              )}
            </div>

            {filteredOrders.length === 0 ? (
              <div className="px-5 py-16 text-center sm:py-20">
                <div
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F2E9] text-xl text-[#B89A65]"
                  aria-hidden="true"
                >
                  ⌕
                </div>

                <p className="mt-4 font-serif text-2xl text-[#542B31]">
                  {mappedOrders.length === 0
                    ? "No orders yet"
                    : "No orders found"}
                </p>

                <p className="mt-2 text-xs text-[#292820]/50">
                  {mappedOrders.length === 0
                    ? "Orders will appear here when demo orders are available."
                    : "Try another search term or status filter."}
                </p>

                {(search || filter !== "All") && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-5 text-[10px] tracking-[0.15em] text-[#542B31] underline underline-offset-4"
                  >
                    RESET FILTERS
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Desktop table */}
                <div className="hidden w-full overflow-x-auto md:block">
                  <table className="w-full min-w-[960px] text-left">
                    <thead>
                      <tr className="border-b border-[#E9E1D5] bg-[#FDFCF9] text-[9px] tracking-[0.14em] text-[#292820]/50">
                        <th scope="col" className="px-5 py-4 font-normal sm:px-6">
                          ORDER
                        </th>
                        <th scope="col" className="px-5 py-4 font-normal sm:px-6">
                          CUSTOMER
                        </th>
                        <th scope="col" className="px-5 py-4 font-normal sm:px-6">
                          PRODUCT
                        </th>
                        <th scope="col" className="px-5 py-4 font-normal sm:px-6">
                          DATE
                        </th>
                        <th scope="col" className="px-5 py-4 font-normal sm:px-6">
                          AMOUNT
                        </th>
                        <th scope="col" className="px-5 py-4 font-normal sm:px-6">
                          STATUS
                        </th>
                        <th scope="col" className="px-5 py-4 font-normal sm:px-6">
                          ACTION
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-[#E9E1D5]">
                      {filteredOrders.map((order) => (
                        <tr
                          key={order.originalId}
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

                          <td className="max-w-[210px] px-5 py-5 text-xs leading-5 text-[#292820]/75">
                            {order.product}
                          </td>

                          <td className="whitespace-nowrap px-5 py-5 text-[10px] text-[#292820]/55 sm:px-6">
                            {order.date}
                          </td>

                          <td className="whitespace-nowrap px-5 py-5 text-xs font-medium text-[#542B31] sm:px-6">
                            {formatCurrency(order.amount)}
                          </td>

                          <td className="px-5 py-5 sm:px-6">
                            <span
                              className={`inline-flex items-center gap-2 border px-2.5 py-1.5 text-[9px] tracking-wide ${statusStyle(order.status)}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${statusDot(order.status)}`}
                              />
                              {order.status}
                            </span>
                          </td>

                          <td className="px-5 py-5 sm:px-6">
                            <button
                              type="button"
                              onClick={() => setSelectedOrderId(order.originalId)}
                              className="whitespace-nowrap text-[10px] tracking-[0.08em] text-[#542B31] underline underline-offset-4 transition hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B89A65]"
                            >
                              VIEW DETAILS
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile order cards */}
                <div className="divide-y divide-[#E9E1D5] md:hidden">
                  {filteredOrders.map((order) => (
                    <article key={order.originalId} className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[9px] tracking-[0.12em] text-[#B89A65]">
                            ORDER ID
                          </p>
                          <p className="mt-1 break-all text-xs font-medium text-[#542B31]">
                            {order.id}
                          </p>
                        </div>

                        <span
                          className={`inline-flex shrink-0 items-center border px-2 py-1.5 text-[9px] ${statusStyle(order.status)}`}
                        >
                          {order.status}
                        </span>
                      </div>

                      <div className="mt-4">
                        <p className="text-xs text-[#292820]">
                          {order.customer}
                        </p>
                        <p className="mt-1 break-all text-[10px] text-[#292820]/45">
                          {order.email}
                        </p>
                      </div>

                      <div className="mt-4">
                        <p className="text-[9px] text-[#292820]/45">
                          PRODUCTS
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#292820]/75">
                          {order.product}
                        </p>
                      </div>

                      <div className="mt-4 flex items-end justify-between gap-3">
                        <div>
                          <p className="text-[9px] text-[#292820]/45">
                            ORDER VALUE
                          </p>
                          <p className="mt-1 font-serif text-lg text-[#542B31]">
                            {formatCurrency(order.amount)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedOrderId(order.originalId)}
                          className="border border-[#B89A65]/50 px-3 py-2 text-[9px] tracking-[0.1em] text-[#542B31] transition hover:bg-[#F7F2E9]"
                        >
                          VIEW DETAILS
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}

            {filteredOrders.length > 0 && (
              <div className="border-t border-[#E9E1D5] bg-[#FDFCF9] px-4 py-3 sm:px-6">
                <p className="text-[9px] text-[#292820]/40">
                  Select View Details to review an order and update its status.
                </p>
              </div>
            )}
          </div>
        </section>

        <footer className="mt-8 border-t border-[#B89A65]/25 pt-5 sm:mt-10">
          <p className="text-center text-[9px] leading-6 text-[#292820]/45 sm:text-[10px]">
            PORTFOLIO DEMONSTRATION · FICTIONAL CUSTOMER ORDERS ·
            NO REAL PAYMENTS OR DELIVERIES ARE CONNECTED.
          </p>
        </footer>
      </div>

      {/* Order details modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#292820]/55 p-3 backdrop-blur-[2px] sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedOrderId(null);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-detail-title"
            className="my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto border border-[#E9E1D5] bg-[#FDFCF9] shadow-2xl"
          >
            {/* Modal header */}
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-[#E9E1D5] bg-[#FDFCF9] px-5 py-5 sm:px-7">
              <div>
                <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
                  VASUNDHARA / ORDER DETAILS
                </p>

                <h2
                  id="order-detail-title"
                  className="mt-2 font-serif text-2xl text-[#542B31] sm:text-3xl"
                >
                  Order Summary
                </h2>

                <p className="mt-1 text-[10px] text-[#292820]/50">
                  {selectedOrder.order_number}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrderId(null)}
                aria-label="Close order details"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E9E1D5] text-xl text-[#542B31] transition hover:bg-[#F7F2E9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B89A65]"
              >
                ×
              </button>
            </div>

            <div className="space-y-7 p-5 sm:p-7">
              {/* Order status and date */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-[9px] tracking-[0.15em] text-[#292820]/45">
                    CURRENT ORDER STATUS
                  </p>

                  <span
                    className={`mt-2 inline-flex items-center border px-3 py-1.5 text-[10px] ${statusStyle(selectedOrder.order_status)}`}
                  >
                    <span
                      className={`mr-2 h-1.5 w-1.5 rounded-full ${statusDot(selectedOrder.order_status)}`}
                    />
                    {selectedOrder.order_status}
                  </span>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-[9px] tracking-[0.15em] text-[#292820]/45">
                    ORDER DATE
                  </p>
                  <p className="mt-2 text-xs text-[#292820]">
                    {formatDateTime(selectedOrder.created_at)}
                  </p>
                </div>
              </div>

              <SectionDivider />

              {/* Customer information */}
              <section>
                <p className="text-[9px] tracking-[0.2em] text-[#B89A65]">
                  CUSTOMER INFORMATION
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[9px] text-[#292820]/45">
                      CUSTOMER NAME
                    </p>
                    <p className="mt-1 text-sm text-[#542B31]">
                      {selectedOrder.customer_name}
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] text-[#292820]/45">
                      EMAIL ADDRESS
                    </p>
                    <p className="mt-1 break-all text-xs text-[#292820]">
                      {selectedOrder.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] text-[#292820]/45">
                      PHONE NUMBER
                    </p>
                    <p className="mt-1 text-xs text-[#292820]">
                      {selectedOrder.phone || "Not provided"}
                    </p>
                  </div>
                </div>
              </section>

              <SectionDivider />

              {/* Shipping address */}
              <section>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[9px] tracking-[0.2em] text-[#B89A65]">
                    SHIPPING ADDRESS
                  </p>

                  <span className="text-[9px] text-[#292820]/40">
                    DELIVERY DETAILS
                  </span>
                </div>

                <div className="mt-4 border border-[#E9E1D5] bg-white p-4">
                  <p className="text-sm font-medium text-[#542B31]">
                    {selectedOrder.shipping_address.full_name}
                  </p>

                  <p className="mt-2 text-xs leading-6 text-[#292820]/70">
                    {selectedOrder.shipping_address.address_line}
                    <br />
                    {selectedOrder.shipping_address.city},{" "}
                    {selectedOrder.shipping_address.state}
                    <br />
                    PIN: {selectedOrder.shipping_address.pincode}
                    <br />
                    {selectedOrder.shipping_address.country}
                  </p>

                  <div className="mt-3 border-t border-[#E9E1D5] pt-3">
                    <p className="text-[9px] text-[#292820]/45">
                      DELIVERY CONTACT
                    </p>
                    <p className="mt-1 text-xs text-[#292820]">
                      {selectedOrder.shipping_address.phone}
                    </p>
                  </div>
                </div>
              </section>

              <SectionDivider />

              {/* Payment information */}
              <section>
                <p className="text-[9px] tracking-[0.2em] text-[#B89A65]">
                  PAYMENT INFORMATION
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="border border-[#E9E1D5] bg-white p-4">
                    <p className="text-[9px] text-[#292820]/45">
                      PAYMENT METHOD
                    </p>

                    <p className="mt-2 font-serif text-xl text-[#542B31]">
                      {selectedOrder.payment_method}
                    </p>

                    <p className="mt-1 text-[9px] text-[#292820]/40">
                      {selectedOrder.payment_method === "COD"
                        ? "Cash on Delivery"
                        : "Online payment"}
                    </p>
                  </div>

                  <div className="border border-[#E9E1D5] bg-white p-4">
                    <p className="text-[9px] text-[#292820]/45">
                      PAYMENT STATUS
                    </p>

                    <span
                      className={`mt-2 inline-flex border px-2.5 py-1.5 text-[10px] ${paymentStyle(selectedOrder.payment_status)}`}
                    >
                      {selectedOrder.payment_status}
                    </span>

                    <p className="mt-1 text-[9px] text-[#292820]/40">
                      Demo payment record
                    </p>
                  </div>
                </div>
              </section>

              <SectionDivider />

              {/* Ordered items */}
              <section>
                <div className="flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="text-[9px] tracking-[0.2em] text-[#B89A65]">
                      ORDERED ITEMS
                    </p>

                    <h3 className="mt-1 font-serif text-xl text-[#542B31]">
                      Product Details
                    </h3>
                  </div>

                  <span className="text-[9px] text-[#292820]/45">
                    {selectedOrder.order_items.length} item(s)
                  </span>
                </div>

                {selectedOrder.order_items.length > 0 ? (
                  <div className="mt-4 space-y-3">
                    {selectedOrder.order_items.map((item, index) => (
                      <article
                        key={`${item.product_id}-${index}`}
                        className="overflow-hidden border border-[#E9E1D5] bg-white"
                      >
                        <div className="flex flex-col gap-4 p-3 sm:flex-row sm:p-4">
                          <div className="mx-auto flex aspect-[3/4] w-full max-w-[170px] shrink-0 items-center justify-center overflow-hidden bg-[#F7F2E9] sm:mx-0 sm:aspect-auto sm:h-36 sm:w-28">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt={item.product_name}
                                className="h-full w-full object-contain"
                                loading="lazy"
                              />
                            ) : (
                              <span className="px-2 text-center text-[10px] text-[#292820]/40">
                                Image unavailable
                              </span>
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-[8px] tracking-[0.18em] text-[#B89A65]">
                                  {item.category.toUpperCase()}
                                </p>

                                <h4 className="mt-1 font-serif text-lg leading-snug text-[#542B31]">
                                  {item.product_name}
                                </h4>
                              </div>

                              <span className="border border-[#E9E1D5] bg-[#FDFCF9] px-2 py-1 text-[8px] tracking-wider text-[#292820]/55">
                                ITEM {index + 1}
                              </span>
                            </div>

                            <div className="mt-3 grid grid-cols-2 gap-3 border-y border-[#E9E1D5] py-3">
                              <div className="min-w-0">
                                <p className="text-[8px] tracking-[0.12em] text-[#292820]/40">
                                  SKU
                                </p>
                                <p className="mt-1 break-all text-[10px] font-medium text-[#542B31]">
                                  {item.sku || "Not assigned"}
                                </p>
                              </div>

                              <div className="min-w-0">
                                <p className="text-[8px] tracking-[0.12em] text-[#292820]/40">
                                  PRODUCT ID
                                </p>
                                <p className="mt-1 break-all text-[10px] font-medium text-[#542B31]">
                                  {item.product_id}
                                </p>
                              </div>
                            </div>

                            {item.selected_variant && (
                              <div className="mt-3">
                                <p className="text-[8px] tracking-[0.12em] text-[#292820]/40">
                                  SELECTED VARIANT
                                </p>
                                <p className="mt-1 text-[10px] text-[#542B31]">
                                  {item.selected_variant}
                                </p>
                              </div>
                            )}

                            <div className="mt-3 grid grid-cols-3 gap-2">
                              <div>
                                <p className="text-[8px] text-[#292820]/40">
                                  UNIT PRICE
                                </p>
                                <p className="mt-1 text-xs text-[#292820]">
                                  {formatCurrency(item.unit_price)}
                                </p>
                              </div>

                              <div>
                                <p className="text-[8px] text-[#292820]/40">
                                  QUANTITY
                                </p>
                                <p className="mt-1 text-xs text-[#292820]">
                                  {item.quantity}
                                </p>
                              </div>

                              <div>
                                <p className="text-[8px] text-[#292820]/40">
                                  ITEM TOTAL
                                </p>
                                <p className="mt-1 text-xs font-semibold text-[#542B31]">
                                  {formatCurrency(
                                    item.unit_price * item.quantity
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 border border-dashed border-[#E9E1D5] p-5 text-center text-xs text-[#292820]/50">
                    No item details are available for this order.
                  </p>
                )}

                {/* Order total */}
                <div className="mt-4 border border-[#E9E1D5] bg-[#F7F2E9] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] tracking-[0.15em] text-[#292820]/60">
                        ORDER TOTAL
                      </p>
                      <p className="mt-1 text-[9px] text-[#292820]/40">
                        As recorded in demo order
                      </p>
                    </div>

                    <p className="font-serif text-2xl text-[#542B31]">
                      {formatCurrency(selectedOrder.total_amount)}
                    </p>
                  </div>
                </div>
              </section>

              <SectionDivider />

              {/* Shipping tracking */}
              <section>
                <p className="text-[9px] tracking-[0.2em] text-[#B89A65]">
                  SHIPPING & TRACKING
                </p>

                <div className="mt-4 flex flex-col gap-2 border border-[#E9E1D5] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[9px] text-[#292820]/45">
                      TRACKING NUMBER
                    </p>

                    <p className="mt-2 break-all text-sm font-medium text-[#542B31]">
                      {selectedOrder.tracking_number || "Not assigned yet"}
                    </p>
                  </div>

                  <span
                    className={`self-start border px-2.5 py-1.5 text-[9px] ${
                      selectedOrder.tracking_number
                        ? "border-[#C5D5E5] bg-[#F0F5FA] text-[#486B8C]"
                        : "border-[#E9E1D5] bg-[#FDFCF9] text-[#292820]/50"
                    }`}
                  >
                    {selectedOrder.tracking_number
                      ? "TRACKING ASSIGNED"
                      : "AWAITING DISPATCH"}
                  </span>
                </div>
              </section>

              <SectionDivider />

              {/* Order activity timeline */}
              <section>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[9px] tracking-[0.2em] text-[#B89A65]">
                      ORDER HISTORY
                    </p>

                    <h3 className="mt-1 font-serif text-xl text-[#542B31]">
                      Activity Timeline
                    </h3>
                  </div>

                  <span className="text-[9px] text-[#292820]/40">
                    {selectedOrder.timeline.length} events
                  </span>
                </div>

                {selectedOrder.timeline.length > 0 ? (
                  <div className="mt-5">
                    {[...selectedOrder.timeline]
                      .sort(
                        (a, b) =>
                          new Date(b.created_at).getTime() -
                          new Date(a.created_at).getTime()
                      )
                      .map((event, index, timeline) => (
                        <div
                          key={event.id}
                          className="relative flex gap-3 pb-6 last:pb-0"
                        >
                          <div className="relative flex w-5 shrink-0 justify-center">
                            <span
                              className={`z-10 mt-1 h-3 w-3 rounded-full border-2 border-white ring-1 ring-[#B89A65] ${statusDot(event.status)}`}
                            />

                            {index !== timeline.length - 1 && (
                              <span className="absolute bottom-0 top-4 w-px bg-[#E9E1D5]" />
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className={`inline-flex border px-2 py-1 text-[9px] ${statusStyle(event.status)}`}
                              >
                                {event.status}
                              </span>

                              <span className="text-[9px] text-[#292820]/40">
                                {formatDateTime(event.created_at)}
                              </span>
                            </div>

                            <p className="mt-2 text-xs leading-5 text-[#292820]/70">
                              {event.note}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="mt-4 border border-dashed border-[#E9E1D5] p-5 text-center text-xs text-[#292820]/50">
                    No activity has been recorded for this order yet.
                  </p>
                )}
              </section>

              <SectionDivider />

              {/* Update order status */}
              <section>
                <label
                  htmlFor="detail-order-status"
                  className="text-[9px] tracking-[0.18em] text-[#B89A65]"
                >
                  UPDATE ORDER STATUS
                </label>

                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <select
                    id="detail-order-status"
                    value={selectedOrder.order_status}
                    disabled={updatingOrder === selectedOrder.id}
                    onChange={(event) =>
                      updateStatus(
                        selectedOrder.id,
                        event.target.value as OrderStatus
                      )
                    }
                    className="min-w-0 flex-1 border border-[#E9E1D5] bg-white px-3 py-3 text-xs text-[#542B31] outline-none focus:border-[#B89A65] disabled:opacity-50"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  {updatingOrder === selectedOrder.id && (
                    <span
                      role="status"
                      className="self-center text-[10px] text-[#94702E]"
                    >
                      Saving...
                    </span>
                  )}
                </div>

                <p className="mt-2 text-[9px] leading-5 text-[#292820]/40">
                  Status changes add a timeline event and update this demo
                  session only. Refreshing resets the demo.
                </p>
              </section>

              <div className="border border-[#B89A65]/25 bg-[#F7F2E9]/60 p-3">
                <p className="text-[9px] leading-5 text-[#542B31]/65">
                  <strong>DEMO NOTICE:</strong> Payment, tracking and refund
                  information are simulated portfolio data. No real payment,
                  shipping or refund service is connected.
                </p>
              </div>
            </div>

            <div className="border-t border-[#E9E1D5] bg-[#FDFCF9] px-5 py-4 text-right sm:px-7">
              <button
                type="button"
                onClick={() => setSelectedOrderId(null)}
                className="bg-[#542B31] px-6 py-3 text-[10px] tracking-[0.15em] text-white transition hover:bg-[#6A3A40] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65]"
              >
                CLOSE DETAILS
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
