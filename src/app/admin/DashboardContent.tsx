
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useAdminDemo } from "@/context/AdminDemoContext";

type Period = 7 | 30;

const currency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);

const safeNumber = (value: unknown) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
};

const safeDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const dateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDate = (value: string) => {
  const date = safeDate(value);

  if (!date) return "Date unavailable";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatShortDate = (date: Date) =>
  date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });

const statusStyles: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-800 border-amber-200",
  Processing: "bg-blue-50 text-blue-800 border-blue-200",
  Shipped: "bg-violet-50 text-violet-800 border-violet-200",
  Delivered: "bg-emerald-50 text-emerald-800 border-emerald-200",
  Cancelled: "bg-rose-50 text-rose-800 border-rose-200",
};

export default function DashboardContent() {
  const { products, orders } = useAdminDemo();
  const [period, setPeriod] = useState<Period>(7);

  const analytics = useMemo(() => {
    const activeOrders = orders.filter(
      (order) => order.order_status !== "Cancelled"
    );

    const revenue = activeOrders.reduce(
      (total, order) => total + safeNumber(order.total_amount),
      0
    );

    const customerEmails = new Set(
      orders
        .map((order) => order.email?.trim().toLowerCase())
        .filter((email): email is string => Boolean(email))
    );

    const totalStock = products.reduce(
      (total, product) => total + Math.max(0, safeNumber(product.stock)),
      0
    );

    const lowStock = products.filter(
      (product) =>
        safeNumber(product.stock) > 0 &&
        safeNumber(product.stock) <=
          safeNumber(product.lowStockThreshold ?? 5)
    );

    const outOfStock = products.filter(
      (product) => safeNumber(product.stock) <= 0
    );

    const pending = orders.filter(
      (order) => order.order_status === "Pending"
    ).length;

    const inProgress = orders.filter(
      (order) =>
        order.order_status === "Processing" ||
        order.order_status === "Shipped"
    ).length;

    const delivered = orders.filter(
      (order) => order.order_status === "Delivered"
    ).length;

    const averageOrderValue =
      activeOrders.length > 0 ? revenue / activeOrders.length : 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const chartDays = Array.from({ length: period }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (period - 1 - index));

      return {
        date,
        key: dateKey(date),
        revenue: 0,
        orders: 0,
      };
    });

    const chartMap = new Map(chartDays.map((day) => [day.key, day]));

    activeOrders.forEach((order) => {
      const date = safeDate(order.created_at);
      if (!date) return;

      const day = chartMap.get(dateKey(date));

      if (day) {
        day.revenue += safeNumber(order.total_amount);
        day.orders += 1;
      }
    });

    const chartRevenue = chartDays.reduce(
      (total, day) => total + day.revenue,
      0
    );

    const chartOrderCount = chartDays.reduce(
      (total, day) => total + day.orders,
      0
    );

    const salesByProduct = new Map<
      string,
      { name: string; units: number }
    >();

    const salesByCategory = new Map<string, number>();

    activeOrders.forEach((order) => {
      order.order_items.forEach((item) => {
        const name = item.product_name?.trim() || "Unnamed product";
        const quantity = Math.max(0, safeNumber(item.quantity));
        const productKey = name.toLowerCase();

        const existing = salesByProduct.get(productKey);

        salesByProduct.set(productKey, {
          name,
          units: (existing?.units || 0) + quantity,
        });

        const matchingProduct = products.find(
          (product) =>
            product.name.toLowerCase() === productKey
        );

        const category =
          matchingProduct?.categoryName ||
          matchingProduct?.category ||
          "Other";

        salesByCategory.set(
          category,
          (salesByCategory.get(category) || 0) + quantity
        );
      });
    });

    const bestSellers = Array.from(salesByProduct.values())
      .sort((a, b) => b.units - a.units)
      .slice(0, 4)
      .map((item) => ({
        ...item,
        product: products.find(
          (product) =>
            product.name.toLowerCase() === item.name.toLowerCase()
        ),
      }));

    const categories = Array.from(salesByCategory.entries())
      .map(([name, units]) => ({ name, units }))
      .sort((a, b) => b.units - a.units);

    const sortByNewest = <T extends { created_at: string }>(
      items: T[]
    ) =>
      [...items].sort(
        (a, b) =>
          (safeDate(b.created_at)?.getTime() || 0) -
          (safeDate(a.created_at)?.getTime() || 0)
      );

    const recentOrders = sortByNewest(orders).slice(0, 5);
    const recentActivity = sortByNewest(orders).slice(0, 4);

    return {
      revenue,
      totalOrders: orders.length,
      customers: customerEmails.size,
      totalProducts: products.length,
      totalStock,
      lowStock,
      outOfStock,
      pending,
      inProgress,
      delivered,
      averageOrderValue,
      chartDays,
      chartRevenue,
      chartOrderCount,
      bestSellers,
      categories,
      recentOrders,
      recentActivity,
    };
  }, [products, orders, period]);

  const totalInventory = products.length;

  const healthyStock = Math.max(
    0,
    totalInventory -
      analytics.lowStock.length -
      analytics.outOfStock.length
  );

  const inventoryTotal = totalInventory || 1;

  const healthPercent = (healthyStock / inventoryTotal) * 100;
  const lowPercent =
    (analytics.lowStock.length / inventoryTotal) * 100;
  const outPercent =
    (analytics.outOfStock.length / inventoryTotal) * 100;

  const maxRevenue = Math.max(
    ...analytics.chartDays.map((day) => day.revenue),
    1
  );

  const chartPoints = analytics.chartDays.map((day, index) => {
    const x =
      analytics.chartDays.length === 1
        ? 350
        : 55 + (index / (analytics.chartDays.length - 1)) * 625;

    const y = 165 - (day.revenue / maxRevenue) * 130;

    return { x, y, ...day };
  });

  const chartLine = chartPoints
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  const chartArea =
    chartPoints.length > 0
      ? `55,165 ${chartLine} 680,165`
      : "";

  const maxCategoryUnits = Math.max(
    ...analytics.categories.map((item) => item.units),
    1
  );

  const actionCount =
    analytics.pending +
    analytics.lowStock.length +
    analytics.outOfStock.length;

  return (
    <main className="min-h-screen bg-[#F8F7F4] px-4 py-6 text-[#292820] sm:px-6 lg:px-9 lg:py-8">
      <div className="mx-auto max-w-[1500px] space-y-7">

        {/* PAGE HEADER */}
        <header className="flex flex-col justify-between gap-5 border-b border-[#E8E3DA] pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9B8C79]">
              <span>VASUNDHARA</span>
              <span className="text-[#C5B69F]">/</span>
              <span>Store management</span>
            </div>

            <h1 className="font-serif text-3xl tracking-tight text-[#542B31] sm:text-4xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-[#81796F]">
              Your business at a glance. Make every decision count.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#542B31] text-sm font-semibold text-white">
              D
            </div>
            <div>
              <p className="text-sm font-semibold text-[#292820]">
                Demo Administrator
              </p>
              <p className="mt-0.5 text-xs text-[#948A7D]">
                Store manager
              </p>
            </div>
          </div>
        </header>

        {/* WELCOME BANNER */}
        <section className="relative overflow-hidden rounded-2xl bg-[#542B31] p-6 text-white sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-14 h-44 w-44 rounded-full border border-white/10" />

          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D7B98B]">
                Store overview
              </p>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl">
                Welcome back, Administrator.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
                Your store is ready. Here is what needs your attention today.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/admin/products"
                className="inline-flex items-center justify-center rounded-lg bg-[#D7B98B] px-5 py-3 text-sm font-semibold text-[#392126] transition hover:bg-[#E7CCA2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                + Add product
              </Link>

              <Link
                href="/admin/orders"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                View orders
              </Link>
            </div>
          </div>
        </section>

        {/* KPI CARDS */}
        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#82796D]">
              Business overview
            </h2>
            <span className="text-right text-xs text-[#A39A8E]">
              All-time demo figures
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              href="/admin/orders"
              label="Total revenue"
              value={currency(analytics.revenue)}
              note="Excluding cancelled orders"
              icon="₹"
              accent
            />
            <StatCard
              href="/admin/orders"
              label="Total orders"
              value={analytics.totalOrders.toString()}
              note={`${analytics.pending} pending orders`}
              icon="↗"
            />
            <StatCard
              href="/admin/customers"
              label="Customers"
              value={analytics.customers.toString()}
              note="Unique customer emails"
              icon="◎"
            />
            <StatCard
              href="/admin/products"
              label="Products"
              value={analytics.totalProducts.toString()}
              note={`${analytics.totalStock} units in inventory`}
              icon="◇"
            />
          </div>
        </section>

        {/* SALES PERFORMANCE */}
        <section className="overflow-hidden rounded-2xl border border-[#EAE5DC] bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F0ECE5] px-5 py-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="font-serif text-xl text-[#542B31] sm:text-2xl">
                Sales performance
              </h2>
              <p className="mt-1 text-xs text-[#958B7E]">
                Revenue generated from non-cancelled orders
              </p>
            </div>

            <div
              className="flex w-fit rounded-lg bg-[#F5F2ED] p-1"
              aria-label="Sales chart date range"
            >
              {([7, 30] as Period[]).map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => setPeriod(days)}
                  aria-pressed={period === days}
                  className={`rounded-md px-4 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A65] ${
                    period === days
                      ? "bg-[#542B31] text-white shadow-sm"
                      : "text-[#81796F] hover:text-[#542B31]"
                  }`}
                >
                  {days} days
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_220px]">
            <div className="min-w-0">
              <div className="mb-5 flex flex-wrap items-end gap-x-8 gap-y-3">
                <div>
                  <p className="text-xs text-[#958B7E]">
                    Revenue in selected period
                  </p>
                  <p className="mt-1 font-serif text-3xl text-[#542B31]">
                    {currency(analytics.chartRevenue)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#958B7E]">
                    Orders in selected period
                  </p>
                  <p className="mt-1 text-xl font-semibold text-[#443C35]">
                    {analytics.chartOrderCount}
                  </p>
                </div>
              </div>

              <div className="w-full">
                <svg
                  viewBox="0 0 720 195"
                  role="img"
                  aria-label={`Revenue chart for the last ${period} days. Total revenue ${currency(analytics.chartRevenue)} from ${analytics.chartOrderCount} orders.`}
                  className="h-auto w-full overflow-visible"
                >
                  {[35, 78, 121, 165].map((y, index) => (
                    <g key={y}>
                      <line
                        x1="55"
                        y1={y}
                        x2="680"
                        y2={y}
                        stroke="#EEEAE3"
                        strokeWidth="1"
                        strokeDasharray="4 5"
                      />
                      <text
                        x="48"
                        y={y + 3}
                        textAnchor="end"
                        fill="#A39A8E"
                        fontSize="9"
                      >
                        {currency((maxRevenue * (3 - index)) / 3)}
                      </text>
                    </g>
                  ))}

                  {analytics.chartRevenue > 0 && (
                    <>
                      <polygon
                        points={chartArea}
                        fill="#542B31"
                        opacity="0.07"
                      />
                      <polyline
                        points={chartLine}
                        fill="none"
                        stroke="#542B31"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {chartPoints.map((point) => (
                        <circle
                          key={point.key}
                          cx={point.x}
                          cy={point.y}
                          r="4"
                          fill="#B89A65"
                          stroke="white"
                          strokeWidth="2"
                        >
                          <title>
                            {formatShortDate(point.date)}:{" "}
                            {currency(point.revenue)} · {point.orders} orders
                          </title>
                        </circle>
                      ))}
                    </>
                  )}

                  {analytics.chartRevenue === 0 && (
                    <text
                      x="365"
                      y="100"
                      textAnchor="middle"
                      fill="#A39A8E"
                      fontSize="13"
                    >
                      No sales recorded in this period
                    </text>
                  )}

                  {analytics.chartDays
                    .filter((_, index) => {
                      const interval = period === 7 ? 1 : 5;
                      return (
                        index % interval === 0 ||
                        index === period - 1
                      );
                    })
                    .map((day) => {
                      const index = analytics.chartDays.indexOf(day);
                      const x =
                        55 + (index / (period - 1)) * 625;

                      return (
                        <text
                          key={day.key}
                          x={x}
                          y="190"
                          textAnchor="middle"
                          fill="#9B9184"
                          fontSize="10"
                        >
                          {formatShortDate(day.date)}
                        </text>
                      );
                    })}
                </svg>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-5 border-t border-[#F0ECE5] pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <div>
                <p className="text-xs text-[#958B7E]">
                  Average order value
                </p>
                <p className="mt-2 font-serif text-2xl text-[#542B31]">
                  {currency(analytics.averageOrderValue)}
                </p>
                <p className="mt-1 text-[11px] text-[#A39A8E]">
                  Based on all non-cancelled orders
                </p>
              </div>

              <div className="h-px bg-[#F0ECE5]" />

              <div>
                <p className="text-xs text-[#958B7E]">
                  Delivered orders
                </p>
                <p className="mt-2 font-serif text-2xl text-[#542B31]">
                  {analytics.delivered}
                </p>
                <p className="mt-1 text-[11px] text-[#A39A8E]">
                  Marked as delivered
                </p>
              </div>

              <div className="h-px bg-[#F0ECE5]" />

              <div>
                <p className="text-xs text-[#958B7E]">
                  In progress
                </p>
                <p className="mt-2 font-serif text-2xl text-[#542B31]">
                  {analytics.inProgress}
                </p>
                <p className="mt-1 text-[11px] text-[#A39A8E]">
                  Processing or shipped
                </p>
              </div>

              <div className="h-px bg-[#F0ECE5]" />

              <div>
                <p className="text-xs text-[#958B7E]">
                  Pending orders
                </p>
                <p className="mt-2 font-serif text-2xl text-[#A16F32]">
                  {analytics.pending}
                </p>
                <Link
                  href="/admin/orders"
                  className="mt-1 inline-block text-[11px] font-semibold text-[#8B6950] hover:text-[#542B31] focus-visible:outline-none focus-visible:underline"
                >
                  Review orders →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ACTION REQUIRED + INVENTORY */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl text-[#542B31]">
                  Action required
                </h2>
                <p className="mt-1 text-xs text-[#958B7E]">
                  Items that need your attention
                </p>
              </div>
              <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-[#F8EFE4] px-2 text-xs font-semibold text-[#946B38]">
                {actionCount}
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <ActionRow
                icon="!"
                title="Pending orders"
                description="Orders waiting for processing"
                count={analytics.pending}
                href="/admin/orders"
                tone="amber"
              />

              <ActionRow
                icon="↓"
                title="Low stock"
                description="Products running low"
                count={analytics.lowStock.length}
                href="/admin/products"
                tone="gold"
              />

              <ActionRow
                icon="×"
                title="Out of stock"
                description="Products unavailable"
                count={analytics.outOfStock.length}
                href="/admin/products"
                tone="rose"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6 xl:col-span-2">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl text-[#542B31]">
                  Inventory health
                </h2>
                <p className="mt-1 text-xs text-[#958B7E]">
                  Stock availability across listed products
                </p>
              </div>
              <Link
                href="/admin/products"
                className="shrink-0 text-xs font-semibold text-[#8B6950] hover:text-[#542B31] focus-visible:outline-none focus-visible:underline"
              >
                Manage stock →
              </Link>
            </div>

            <div className="mt-7">
              <div className="mb-3 flex items-end justify-between gap-3">
                <div>
                  <p className="font-serif text-3xl text-[#542B31]">
                    {analytics.totalStock}
                  </p>
                  <p className="mt-1 text-xs text-[#958B7E]">
                    Total units in inventory
                  </p>
                </div>
                <p className="text-xs text-[#958B7E]">
                  {products.length} products
                </p>
              </div>

              {totalInventory > 0 ? (
                <div
                  className="flex h-3 overflow-hidden rounded-full bg-[#F0ECE5]"
                  role="img"
                  aria-label={`${healthyStock} healthy products, ${analytics.lowStock.length} low-stock products and ${analytics.outOfStock.length} out-of-stock products`}
                >
                  <div
                    className="bg-[#667A59]"
                    style={{ width: `${healthPercent}%` }}
                  />
                  <div
                    className="bg-[#D4A34F]"
                    style={{ width: `${lowPercent}%` }}
                  />
                  <div
                    className="bg-[#A94F4F]"
                    style={{ width: `${outPercent}%` }}
                  />
                </div>
              ) : (
                <div className="rounded-lg bg-[#F9F7F3] px-4 py-5 text-center text-xs text-[#958B7E]">
                  No products have been added to the demo inventory yet.
                </div>
              )}

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <InventoryLegend
                  color="bg-[#667A59]"
                  label="Healthy products"
                  value={healthyStock}
                />
                <InventoryLegend
                  color="bg-[#D4A34F]"
                  label="Low-stock products"
                  value={analytics.lowStock.length}
                />
                <InventoryLegend
                  color="bg-[#A94F4F]"
                  label="Out-of-stock products"
                  value={analytics.outOfStock.length}
                />
              </div>
            </div>

            {(analytics.lowStock.length > 0 ||
              analytics.outOfStock.length > 0) && (
              <div className="mt-6 border-t border-[#F0ECE5] pt-4">
                <p className="mb-3 text-xs font-semibold text-[#82796D]">
                  Stock attention list
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[...analytics.outOfStock, ...analytics.lowStock]
                    .slice(0, 4)
                    .map((product) => {
                      const isOut = safeNumber(product.stock) <= 0;

                      return (
                        <div
                          key={product.id}
                          className="flex items-center justify-between gap-3 rounded-xl bg-[#FAF8F5] p-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#443C35]">
                              {product.name}
                            </p>
                            <p className="mt-1 text-[10px] text-[#958B7E]">
                              {product.categoryName || product.category}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                              isOut
                                ? "bg-rose-50 text-rose-700"
                                : "bg-amber-50 text-amber-800"
                            }`}
                          >
                            {isOut
                              ? "Out of stock"
                              : `${product.stock} left`}
                          </span>
                        </div>
                      );
                    })}
                </div>

                {(analytics.lowStock.length +
                  analytics.outOfStock.length >
                  4) && (
                  <Link
                    href="/admin/products"
                    className="mt-3 inline-block text-xs font-semibold text-[#8B6950] hover:text-[#542B31]"
                  >
                    View all stock alerts →
                  </Link>
                )}
              </div>
            )}
          </div>
        </section>

        {/* BEST SELLERS + CATEGORY PERFORMANCE */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <div className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl text-[#542B31]">
                  Best-selling sarees
                </h2>
                <p className="mt-1 text-xs text-[#958B7E]">
                  Units sold from active demo orders
                </p>
              </div>
              <Link
                href="/admin/products"
                className="shrink-0 text-xs font-semibold text-[#8B6950] hover:text-[#542B31]"
              >
                Products →
              </Link>
            </div>

            <div className="mt-5 space-y-4">
              {analytics.bestSellers.length === 0 ? (
                <p className="rounded-xl bg-[#F9F7F3] p-5 text-sm text-[#958B7E]">
                  No product sales recorded yet.
                </p>
              ) : (
                analytics.bestSellers.map((item, index) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-3"
                  >
                    <span className="w-5 text-xs font-semibold text-[#B19A7C]">
                      0{index + 1}
                    </span>

                    {item.product?.image ? (
                      <img
                        src={item.product.image}
                        alt={item.name}
                        className="h-12 w-12 rounded-lg border border-[#EEE8DF] bg-[#F8F5EF] object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F3EEE6] font-serif text-lg text-[#8B6950]">
                        V
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[#443C35]">
                        {item.name}
                      </p>
                      <p className="mt-1 text-[11px] text-[#958B7E]">
                        {item.product?.categoryName ||
                          item.product?.category ||
                          "Product"}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-semibold text-[#542B31]">
                        {item.units}
                      </p>
                      <p className="text-[10px] text-[#958B7E]">
                        units sold
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6">
            <div>
              <h2 className="font-serif text-xl text-[#542B31]">
                Category performance
              </h2>
              <p className="mt-1 text-xs text-[#958B7E]">
                Units sold across product collections
              </p>
            </div>

            <div className="mt-6 space-y-5">
              {analytics.categories.length === 0 ? (
                <p className="rounded-xl bg-[#F9F7F3] p-5 text-sm text-[#958B7E]">
                  No category sales recorded yet.
                </p>
              ) : (
                analytics.categories.map((category) => (
                  <div key={category.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-[#5F584F]">
                        {category.name}
                      </span>
                      <span className="text-xs font-semibold text-[#542B31]">
                        {category.units} sold
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#F1EEE8]">
                      <div
                        className="h-full rounded-full bg-[#B89A65] transition-all duration-500"
                        style={{
                          width: `${
                            (category.units / maxCategoryUnits) * 100
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>

            <p className="mt-6 border-t border-[#F0ECE5] pt-4 text-[11px] leading-5 text-[#A0978B]">
              Performance is based on product quantities in non-cancelled
              demo orders. Categories are matched against the current product
              catalogue.
            </p>
          </div>
        </section>

        {/* RECENT ORDERS + ACTIVITY */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="overflow-hidden rounded-2xl border border-[#EAE5DC] bg-white xl:col-span-2">
            <div className="flex items-center justify-between gap-3 border-b border-[#F0ECE5] px-5 py-5 sm:px-6">
              <div>
                <h2 className="font-serif text-xl text-[#542B31]">
                  Recent orders
                </h2>
                <p className="mt-1 text-xs text-[#958B7E]">
                  Latest customer orders
                </p>
              </div>
              <Link
                href="/admin/orders"
                className="shrink-0 text-xs font-semibold text-[#8B6950] hover:text-[#542B31]"
              >
                See all →
              </Link>
            </div>

            {analytics.recentOrders.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <p className="text-sm font-medium text-[#5F584F]">
                  No orders available yet.
                </p>
                <p className="mt-1 text-xs text-[#A0978B]">
                  New demo orders will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left">
                  <thead>
                    <tr className="bg-[#FBFAF8] text-[10px] font-semibold uppercase tracking-[0.13em] text-[#9B9184]">
                      <th className="px-6 py-3">Order</th>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-6 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.recentOrders.map((order) => (
                      <tr
                        key={order.id}
                        className="border-t border-[#F2EEE8] text-sm transition hover:bg-[#FCFBF9]"
                      >
                        <td className="whitespace-nowrap px-6 py-4 font-semibold text-[#542B31]">
                          {order.order_number}
                        </td>
                        <td className="px-4 py-4 text-[#5F584F]">
                          {order.customer_name}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-xs text-[#958B7E]">
                          {formatDate(order.created_at)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 font-medium text-[#292820]">
                          {currency(safeNumber(order.total_amount))}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                              statusStyles[order.order_status] ||
                              "border-gray-200 bg-gray-50 text-gray-700"
                            }`}
                          >
                            {order.order_status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* RECENT ACTIVITY */}
          <div className="rounded-2xl border border-[#EAE5DC] bg-white p-5 sm:p-6">
            <div>
              <h2 className="font-serif text-xl text-[#542B31]">
                Recent activity
              </h2>
              <p className="mt-1 text-xs text-[#958B7E]">
                Latest order placements
              </p>
            </div>

            <div className="mt-5 space-y-5">
              {analytics.recentActivity.length === 0 ? (
                <p className="text-sm text-[#958B7E]">
                  No recent activity.
                </p>
              ) : (
                analytics.recentActivity.map((order) => (
                  <div key={order.id} className="flex gap-3">
                    <div className="relative flex w-8 shrink-0 justify-center">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3EEE6] text-sm text-[#8B6950]">
                        +
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs leading-5 text-[#5F584F]">
                        <span className="font-semibold text-[#542B31]">
                          {order.customer_name}
                        </span>{" "}
                        placed an order
                      </p>
                      <p className="mt-1 text-[11px] text-[#A0978B]">
                        {order.order_number} · {formatDate(order.created_at)}
                      </p>
                      <span
                        className={`mt-2 inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                          statusStyles[order.order_status] ||
                          "border-gray-200 bg-gray-50 text-gray-700"
                        }`}
                      >
                        {order.order_status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            <Link
              href="/admin/orders"
              className="mt-5 block border-t border-[#F0ECE5] pt-4 text-center text-xs font-semibold text-[#8B6950] hover:text-[#542B31]"
            >
              View order activity →
            </Link>
          </div>
        </section>

        {/* DEMO NOTICE */}
        <footer className="rounded-xl border border-[#E8E0D4] bg-[#F3EFE8] px-5 py-4">
          <p className="text-xs leading-5 text-[#82776A]">
            <span className="font-semibold text-[#542B31]">
              Interactive portfolio demo.
            </span>{" "}
            Products, orders and customer details are fictional sample data.
            Analytics are calculated from the available demo records. Changes
            made in this admin panel are temporary and reset when the page is
            refreshed.
          </p>
        </footer>
      </div>
    </main>
  );
}

function StatCard({
  href,
  label,
  value,
  note,
  icon,
  accent = false,
}: {
  href: string;
  label: string;
  value: string;
  note: string;
  icon: string;
  accent?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl border border-[#EAE5DC] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#D8C9B6] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A65]"
      aria-label={`${label}: ${value}. Open related section.`}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-[#8D8377]">{label}</p>
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-xl font-serif text-lg transition group-hover:scale-105 ${
            accent
              ? "bg-[#F3EAE0] text-[#8B5B38]"
              : "bg-[#F6F3EE] text-[#806A55]"
          }`}
        >
          {icon}
        </span>
      </div>

      <p className="mt-5 break-words font-serif text-2xl text-[#542B31] sm:text-3xl">
        {value}
      </p>

      <div className="mt-2 flex items-center justify-between gap-2">
        <p className="text-[11px] text-[#A0978B]">{note}</p>
        <span className="text-xs text-[#B89A65] opacity-0 transition group-hover:opacity-100">
          →
        </span>
      </div>
    </Link>
  );
}

function ActionRow({
  icon,
  title,
  description,
  count,
  href,
  tone,
}: {
  icon: string;
  title: string;
  description: string;
  count: number;
  href: string;
  tone: "amber" | "gold" | "rose";
}) {
  const toneStyles = {
    amber: "bg-amber-50 text-amber-800",
    gold: "bg-[#F7F0E3] text-[#946B38]",
    rose: "bg-rose-50 text-rose-700",
  };

  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-xl border border-[#F0ECE5] p-3 transition hover:border-[#D8C9B6] hover:bg-[#FCFBF9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89A65]"
    >
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-semibold ${toneStyles[tone]}`}
      >
        {icon}
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-xs font-semibold text-[#443C35]">
          {title}
        </span>
        <span className="mt-1 block text-[10px] text-[#958B7E]">
          {description}
        </span>
      </span>

      <span className="text-sm font-semibold text-[#542B31]">
        {count}
      </span>
    </Link>
  );
}

function InventoryLegend({
  color,
  label,
  value,
}: {
  color: string;
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${color}`} />
      <div>
        <p className="text-xs text-[#8D8377]">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-[#443C35]">
          {value}
        </p>
      </div>
    </div>
  );
}
