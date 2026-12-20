
"use client";

import { useMemo, useState } from "react";
import { useAdminDemo } from "@/context/AdminDemoContext";
import type { DemoOrder, OrderStatus } from "@/data/adminDemoData";

type CustomerSegment = "New" | "Repeat" | "VIP";
type SegmentFilter = "All" | CustomerSegment;
type SortOption = "recent" | "spending" | "orders" | "oldest";

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: number;
  spent: number;
  joined: string;
  latestOrder: number;
  lastOrderDate: string;
  orderHistory: DemoOrder[];
  segment: CustomerSegment;
};

const VIP_SPEND_THRESHOLD = 15000;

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

function formatDateTime(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsedDate);
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function getCustomerSegment(
  orders: number,
  spent: number
): CustomerSegment {
  if (spent >= VIP_SPEND_THRESHOLD) return "VIP";
  if (orders >= 2) return "Repeat";
  return "New";
}

function segmentStyle(segment: CustomerSegment) {
  switch (segment) {
    case "VIP":
      return "border-[#B89A65]/50 bg-[#F8F0DE] text-[#80612B]";
    case "Repeat":
      return "border-[#D9E2ED] bg-[#EEF3F8] text-[#45627D]";
    default:
      return "border-[#E9E1D5] bg-[#F7F2E9] text-[#806A45]";
  }
}

function statusStyle(status: OrderStatus) {
  switch (status) {
    case "Delivered":
      return "border-[#D5E5D5] bg-[#EEF5ED] text-[#426B43]";
    case "Shipped":
      return "border-[#D9E2ED] bg-[#EEF3F8] text-[#45627D]";
    case "Processing":
      return "border-[#E8DDBF] bg-[#F8F2E3] text-[#8A6C2F]";
    case "Cancelled":
      return "border-[#E8D5D5] bg-[#F8EEEE] text-[#995454]";
    default:
      return "border-[#E9E1D5] bg-[#F7F2E9] text-[#806A45]";
  }
}

function getCustomerData(orders: DemoOrder[]): Customer[] {
  const customerMap = new Map<string, Customer>();

  orders.forEach((order) => {
    const email = order.email.trim().toLowerCase();

    if (!email) return;

    const orderDate = new Date(order.created_at).getTime();
    const validOrderDate = Number.isNaN(orderDate) ? 0 : orderDate;
    const isCancelled = order.order_status === "Cancelled";

    const existingCustomer = customerMap.get(email);

    if (!existingCustomer) {
      const customer = {
        id: "",
        name: order.customer_name,
        email: order.email,
        phone: order.phone,
        orders: isCancelled ? 0 : 1,
        spent: isCancelled ? 0 : Number(order.total_amount) || 0,
        joined: order.created_at,
        latestOrder: validOrderDate,
        lastOrderDate: order.created_at,
        orderHistory: [order],
        segment: "New" as CustomerSegment,
      };

      customer.segment = getCustomerSegment(
        customer.orders,
        customer.spent
      );

      customerMap.set(email, customer);
      return;
    }

    existingCustomer.orderHistory.push(order);

    if (!isCancelled) {
      existingCustomer.orders += 1;
      existingCustomer.spent += Number(order.total_amount) || 0;
    }

    const existingJoinedDate = new Date(
      existingCustomer.joined
    ).getTime();

    if (
      !Number.isNaN(orderDate) &&
      (Number.isNaN(existingJoinedDate) ||
        orderDate < existingJoinedDate)
    ) {
      existingCustomer.joined = order.created_at;
    }

    if (validOrderDate > existingCustomer.latestOrder) {
      existingCustomer.name = order.customer_name;
      existingCustomer.phone = order.phone;
      existingCustomer.email = order.email;
      existingCustomer.latestOrder = validOrderDate;
      existingCustomer.lastOrderDate = order.created_at;
    }

    existingCustomer.segment = getCustomerSegment(
      existingCustomer.orders,
      existingCustomer.spent
    );
  });

  return Array.from(customerMap.values())
    .sort((a, b) => b.latestOrder - a.latestOrder)
    .map((customer, index) => ({
      ...customer,
      id: `CU-${String(index + 1).padStart(3, "0")}`,
      orderHistory: [...customer.orderHistory].sort(
        (a, b) =>
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
      ),
    }));
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col gap-1 border-b border-[#E9E1D5] py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-[10px] tracking-wider text-[#292820]/45">
        {label}
      </span>
      <span className="break-words text-xs font-medium text-[#542B31] sm:text-right">
        {value || "—"}
      </span>
    </div>
  );
}

function StatCard({
  label,
  value,
  detail,
  icon,
}: {
  label: string;
  value: string;
  detail: string;
  icon: string;
}) {
  return (
    <article className="relative min-w-0 overflow-hidden border border-[#E9E1D5] bg-white p-5 sm:p-6">
      <div className="absolute left-0 top-0 h-[2px] w-full bg-[#B89A65]" />

      <div className="flex items-start justify-between gap-3">
        <p className="text-[9px] tracking-[0.15em] text-[#292820]/50 sm:text-[10px]">
          {label}
        </p>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#F7F2E9] font-serif text-sm text-[#B89A65]">
          {icon}
        </span>
      </div>

      <p className="mt-4 break-words font-serif text-2xl text-[#542B31] sm:text-3xl">
        {value}
      </p>

      <p className="mt-2 text-[10px] leading-5 text-[#292820]/45">
        {detail}
      </p>
    </article>
  );
}

export default function AdminCustomersPage() {
  const { orders } = useAdminDemo();

  const [search, setSearch] = useState("");
  const [segmentFilter, setSegmentFilter] =
    useState<SegmentFilter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("recent");
  const [selectedCustomerId, setSelectedCustomerId] =
    useState<string | null>(null);

  const customers = useMemo(
    () => getCustomerData(orders),
    [orders]
  );

  const totalOrders = customers.reduce(
    (total, customer) => total + customer.orders,
    0
  );

  const totalSpent = customers.reduce(
    (total, customer) => total + customer.spent,
    0
  );

  const repeatCustomers = customers.filter(
    (customer) => customer.orders >= 2
  ).length;

  const repeatRate =
    customers.length > 0
      ? (repeatCustomers / customers.length) * 100
      : 0;

  const averageOrderValue =
    totalOrders > 0 ? totalSpent / totalOrders : 0;

  const averageLifetimeValue =
    customers.length > 0 ? totalSpent / customers.length : 0;

  const vipCustomers = customers.filter(
    (customer) => customer.segment === "VIP"
  ).length;

  const newCustomers = customers.filter(
    (customer) => customer.segment === "New"
  ).length;

  const segmentCounts = {
    All: customers.length,
    New: newCustomers,
    Repeat: repeatCustomers,
    VIP: vipCustomers,
  };

  const filteredCustomers = useMemo(() => {
    const query = search.toLowerCase().trim();

    const result = customers.filter((customer) => {
      const matchesSearch =
        !query ||
        `${customer.name} ${customer.email} ${customer.phone} ${customer.id}`
          .toLowerCase()
          .includes(query);

      const matchesSegment =
        segmentFilter === "All" ||
        customer.segment === segmentFilter;

      return matchesSearch && matchesSegment;
    });

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case "spending":
          return b.spent - a.spent;
        case "orders":
          return b.orders - a.orders;
        case "oldest":
          return a.latestOrder - b.latestOrder;
        default:
          return b.latestOrder - a.latestOrder;
      }
    });
  }, [customers, search, segmentFilter, sortBy]);

  const selectedCustomer =
    customers.find(
      (customer) => customer.email.toLowerCase() === selectedCustomerId
    ) ?? null;

  const summaryCards = [
    {
      label: "TOTAL CUSTOMERS",
      value: customers.length.toString().padStart(2, "0"),
      detail: `${newCustomers} new customers in this demo`,
      icon: "01",
    },
    {
      label: "REPEAT CUSTOMER RATE",
      value: `${repeatRate.toFixed(1)}%`,
      detail: `${repeatCustomers} customers with 2+ orders`,
      icon: "02",
    },
    {
      label: "AVERAGE ORDER VALUE",
      value: formatCurrency(averageOrderValue),
      detail: "Based on non-cancelled orders",
      icon: "03",
    },
    {
      label: "CUSTOMER LIFETIME VALUE",
      value: formatCurrency(averageLifetimeValue),
      detail: "Average non-cancelled spend per customer",
      icon: "04",
    },
  ];

  function openCustomer(customer: Customer) {
    setSelectedCustomerId(customer.email.toLowerCase());
  }

  function closeCustomer() {
    setSelectedCustomerId(null);
  }

  return (
    <main className="min-h-screen bg-[#F7F2E9] px-5 py-8 text-[#292820] sm:px-8 md:px-10 md:py-10 lg:px-14">
      <div className="mx-auto max-w-7xl">
        {/* Page heading */}
        <header className="mb-9">
          <p className="mb-3 text-[9px] tracking-[0.3em] text-[#B89A65] sm:text-[10px]">
            VASUNDHARA / ADMINISTRATION
          </p>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-serif text-3xl leading-tight text-[#542B31] sm:text-4xl md:text-5xl">
                Customer Management
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#292820]/60">
                Understand your customer relationships, purchase
                patterns and customer value.
              </p>
            </div>

            <p className="text-[9px] tracking-[0.2em] text-[#292820]/40">
              CUSTOMER RELATIONSHIP OVERVIEW
            </p>
          </div>
        </header>

        {/* Demo notice */}
        <div className="mb-7 border border-[#B89A65]/30 bg-white/60 px-4 py-3 text-[10px] leading-5 text-[#542B31]/75">
          INTERACTIVE DEMO — Customer profiles and purchase records
          use fictional sample orders. Changes are temporary and
          reset when you refresh.
        </div>

        {/* Analytics */}
        <section aria-label="Customer analytics" className="mb-9">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-[9px] tracking-[0.2em] text-[#B89A65]">
                BUSINESS PERFORMANCE
              </p>
              <h2 className="font-serif text-2xl text-[#542B31] sm:text-3xl">
                Customer Insights
              </h2>
            </div>

            <span className="text-[9px] tracking-wider text-[#292820]/40">
              SAMPLE DATA
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {summaryCards.map((card) => (
              <StatCard key={card.label} {...card} />
            ))}
          </div>
        </section>

        {/* Segmentation */}
        <section className="mb-9 border border-[#E9E1D5] bg-white p-5 sm:p-6">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="mb-1 text-[9px] tracking-[0.2em] text-[#B89A65]">
                CUSTOMER SEGMENTATION
              </p>
              <h2 className="font-serif text-2xl text-[#542B31] sm:text-3xl">
                Know Your Customers
              </h2>
              <p className="mt-2 text-xs leading-5 text-[#292820]/50">
                Group customers by purchase frequency and lifetime spend.
              </p>
            </div>

            <p className="text-[9px] text-[#292820]/40">
              VIP THRESHOLD: ₹15,000
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => setSegmentFilter("New")}
              className={`group border p-4 text-left transition ${
                segmentFilter === "New"
                  ? "border-[#B89A65] bg-[#F7F2E9]"
                  : "border-[#E9E1D5] bg-white hover:bg-[#FCFAF6]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9px] tracking-[0.16em] text-[#806A45]">
                  NEW CUSTOMERS
                </span>
                <span className="h-2 w-2 rounded-full bg-[#B89A65]" />
              </div>
              <p className="mt-3 font-serif text-3xl text-[#542B31]">
                {newCustomers.toString().padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] text-[#292820]/50">
                One non-cancelled order
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSegmentFilter("Repeat")}
              className={`group border p-4 text-left transition ${
                segmentFilter === "Repeat"
                  ? "border-[#45627D] bg-[#EEF3F8]"
                  : "border-[#E9E1D5] bg-white hover:bg-[#FCFAF6]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9px] tracking-[0.16em] text-[#45627D]">
                  REPEAT CUSTOMERS
                </span>
                <span className="h-2 w-2 rounded-full bg-[#7894AE]" />
              </div>
              <p className="mt-3 font-serif text-3xl text-[#542B31]">
                {repeatCustomers.toString().padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] text-[#292820]/50">
                Two or more non-cancelled orders
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSegmentFilter("VIP")}
              className={`group border p-4 text-left transition ${
                segmentFilter === "VIP"
                  ? "border-[#B89A65] bg-[#F8F0DE]"
                  : "border-[#E9E1D5] bg-white hover:bg-[#FCFAF6]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[9px] tracking-[0.16em] text-[#80612B]">
                  VIP CUSTOMERS
                </span>
                <span className="h-2 w-2 rounded-full bg-[#B89A65]" />
              </div>
              <p className="mt-3 font-serif text-3xl text-[#542B31]">
                {vipCustomers.toString().padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] text-[#292820]/50">
                Lifetime spend of ₹15,000 or more
              </p>
            </button>
          </div>

          <p className="mt-4 text-[10px] leading-5 text-[#292820]/45">
            Note: VIP is a spending-based segment and can include
            customers who also qualify as repeat buyers. Segment cards
            apply the selected category as a filter.
          </p>
        </section>

        {/* Customer directory */}
        <section className="overflow-hidden border border-[#E9E1D5] bg-white">
          <div className="border-b border-[#E9E1D5] px-5 py-5 sm:px-7 sm:py-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <p className="mb-1 text-[9px] tracking-[0.2em] text-[#B89A65]">
                  CUSTOMER DIRECTORY
                </p>

                <h2 className="font-serif text-2xl text-[#542B31] sm:text-3xl">
                  All Customers
                </h2>

                <p className="mt-1 text-xs text-[#292820]/50">
                  Browse customer profiles and purchase history.
                </p>
              </div>

              <span className="text-[10px] tracking-[0.14em] text-[#292820]/50">
                {filteredCustomers.length} OF {customers.length} CUSTOMERS
              </span>
            </div>
          </div>

          {/* Search and filters */}
          <div className="border-b border-[#E9E1D5] bg-[#FCFAF6] p-4 sm:px-7 sm:py-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="flex min-w-0 flex-1 items-center border border-[#E9E1D5] bg-white px-3 transition focus-within:border-[#B89A65]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 shrink-0 text-[#292820]/40"
                >
                  <circle
                    cx="10.8"
                    cy="10.8"
                    r="6.8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="m16 16 4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search name, email, phone or ID..."
                  aria-label="Search customers"
                  className="min-w-0 w-full bg-transparent px-3 py-3 text-xs text-[#292820] outline-none placeholder:text-[#292820]/35 sm:text-sm"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="shrink-0 px-2 py-1 text-xs text-[#542B31] transition hover:text-[#B89A65]"
                  >
                    CLEAR
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                <select
                  value={segmentFilter}
                  onChange={(event) =>
                    setSegmentFilter(event.target.value as SegmentFilter)
                  }
                  aria-label="Filter customers by segment"
                  className="min-w-0 border border-[#E9E1D5] bg-white px-3 py-3 text-xs text-[#542B31] outline-none focus:border-[#B89A65]"
                >
                  <option value="All">All segments</option>
                  <option value="New">New customers</option>
                  <option value="Repeat">Repeat customers</option>
                  <option value="VIP">VIP customers</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(event) =>
                    setSortBy(event.target.value as SortOption)
                  }
                  aria-label="Sort customers"
                  className="min-w-0 border border-[#E9E1D5] bg-white px-3 py-3 text-xs text-[#542B31] outline-none focus:border-[#B89A65]"
                >
                  <option value="recent">Recently active</option>
                  <option value="spending">Highest spending</option>
                  <option value="orders">Most orders</option>
                  <option value="oldest">Least recent</option>
                </select>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSegmentFilter("All");
                    setSortBy("recent");
                  }}
                  className="col-span-2 border border-[#E9E1D5] bg-white px-3 py-3 text-[9px] tracking-wider text-[#542B31] transition hover:border-[#B89A65] sm:col-span-1"
                >
                  RESET FILTERS
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {(["All", "New", "Repeat", "VIP"] as SegmentFilter[]).map(
                (segment) => (
                  <button
                    key={segment}
                    type="button"
                    onClick={() => setSegmentFilter(segment)}
                    className={`border px-3 py-2 text-[9px] tracking-wider transition ${
                      segmentFilter === segment
                        ? "border-[#542B31] bg-[#542B31] text-white"
                        : "border-[#E9E1D5] bg-white text-[#542B31] hover:border-[#B89A65]"
                    }`}
                  >
                    {segment === "All" ? "ALL" : segment.toUpperCase()}
                    <span className="ml-2 opacity-70">
                      {segmentCounts[segment]}
                    </span>
                  </button>
                )
              )}
            </div>
          </div>

          {/* Empty state */}
          {filteredCustomers.length === 0 ? (
            <div className="px-5 py-16 text-center sm:py-20">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F2E9]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5 text-[#542B31]/60"
                >
                  <circle
                    cx="10.8"
                    cy="10.8"
                    r="6.8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="m16 16 4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              <h3 className="font-serif text-2xl text-[#542B31]">
                {customers.length === 0
                  ? "No customers yet"
                  : "No customers found"}
              </h3>

              <p className="mt-2 text-sm text-[#292820]/55">
                {customers.length === 0
                  ? "Customer records will appear here when sample orders are available."
                  : "Try another search term or change your filters."}
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSegmentFilter("All");
                  setSortBy("recent");
                }}
                className="mt-5 border-b border-[#B89A65] pb-1 text-[10px] tracking-[0.15em] text-[#542B31] transition hover:text-[#B89A65]"
              >
                RESET SEARCH AND FILTERS
              </button>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[950px] text-left">
                  <thead className="bg-[#F7F2E9]">
                    <tr className="text-[9px] tracking-[0.15em] text-[#292820]/55">
                      <th scope="col" className="px-6 py-4 font-medium sm:px-7">
                        CUSTOMER
                      </th>
                      <th scope="col" className="px-6 py-4 font-medium">
                        SEGMENT
                      </th>
                      <th scope="col" className="px-6 py-4 font-medium">
                        ORDERS
                      </th>
                      <th scope="col" className="px-6 py-4 font-medium">
                        TOTAL SPENT
                      </th>
                      <th scope="col" className="px-6 py-4 font-medium">
                        LAST ORDER
                      </th>
                      <th scope="col" className="px-6 py-4 font-medium">
                        ACTION
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E9E1D5]">
                    {filteredCustomers.map((customer) => (
                      <tr
                        key={customer.email.toLowerCase()}
                        className="transition-colors hover:bg-[#FCFAF6]"
                      >
                        <td className="px-6 py-5 sm:px-7">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E9E1D5] bg-[#F7F2E9] font-serif text-sm text-[#542B31]">
                              {getInitials(customer.name)}
                            </div>

                            <div className="min-w-0">
                              <p className="text-sm font-medium text-[#542B31]">
                                {customer.name}
                              </p>
                              <p className="mt-1 max-w-[190px] truncate text-[10px] text-[#292820]/50">
                                {customer.email}
                              </p>
                              <p className="mt-1 text-[9px] tracking-wider text-[#292820]/35">
                                {customer.id}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`inline-flex border px-2.5 py-1 text-[9px] tracking-wider ${segmentStyle(
                              customer.segment
                            )}`}
                          >
                            {customer.segment.toUpperCase()}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <span className="inline-flex min-w-8 items-center justify-center border border-[#E9E1D5] bg-[#FCFAF6] px-2.5 py-1 text-xs text-[#542B31]">
                            {customer.orders}
                          </span>
                        </td>

                        <td className="px-6 py-5">
                          <p className="text-sm font-medium text-[#542B31]">
                            {formatCurrency(customer.spent)}
                          </p>
                          <p className="mt-1 text-[10px] text-[#292820]/40">
                            Lifetime value
                          </p>
                        </td>

                        <td className="px-6 py-5 text-xs text-[#292820]/60">
                          {formatDate(customer.lastOrderDate)}
                        </td>

                        <td className="px-6 py-5">
                          <button
                            type="button"
                            onClick={() => openCustomer(customer)}
                            className="border-b border-[#B89A65] pb-1 text-[10px] tracking-wider text-[#542B31] transition hover:text-[#B89A65]"
                          >
                            VIEW PROFILE
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile customer cards */}
              <div className="divide-y divide-[#E9E1D5] md:hidden">
                {filteredCustomers.map((customer) => (
                  <article
                    key={customer.email.toLowerCase()}
                    className="p-5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E9E1D5] bg-[#F7F2E9] font-serif text-sm text-[#542B31]">
                        {getInitials(customer.name)}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm font-medium text-[#542B31]">
                            {customer.name}
                          </h3>
                          <span
                            className={`border px-2 py-1 text-[8px] tracking-wider ${segmentStyle(
                              customer.segment
                            )}`}
                          >
                            {customer.segment.toUpperCase()}
                          </span>
                        </div>

                        <p className="mt-1 break-all text-xs text-[#292820]/65">
                          {customer.email}
                        </p>
                        <p className="mt-1 text-xs text-[#292820]/50">
                          {customer.phone}
                        </p>
                        <p className="mt-1 text-[9px] tracking-wider text-[#292820]/40">
                          {customer.id}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-2 border-y border-[#E9E1D5] py-3">
                      <div>
                        <p className="text-[8px] tracking-wider text-[#292820]/45">
                          ORDERS
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#542B31]">
                          {customer.orders}
                        </p>
                      </div>

                      <div>
                        <p className="text-[8px] tracking-wider text-[#292820]/45">
                          TOTAL SPENT
                        </p>
                        <p className="mt-1 break-words text-sm font-medium text-[#542B31]">
                          {formatCurrency(customer.spent)}
                        </p>
                      </div>

                      <div>
                        <p className="text-[8px] tracking-wider text-[#292820]/45">
                          LAST ORDER
                        </p>
                        <p className="mt-1 text-xs text-[#542B31]">
                          {formatDate(customer.lastOrderDate)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openCustomer(customer)}
                      className="mt-4 w-full border border-[#542B31] px-4 py-3 text-[9px] tracking-[0.18em] text-[#542B31] transition hover:bg-[#542B31] hover:text-white"
                    >
                      VIEW CUSTOMER PROFILE
                    </button>
                  </article>
                ))}
              </div>
            </>
          )}

          {filteredCustomers.length > 0 && (
            <div className="flex flex-col gap-2 border-t border-[#E9E1D5] bg-[#FCFAF6] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <p className="text-[10px] text-[#292820]/45">
                Displaying {filteredCustomers.length} customer records
              </p>

              <p className="text-[9px] tracking-[0.15em] text-[#B89A65]">
                VASUNDHARA CUSTOMER DIRECTORY
              </p>
            </div>
          )}
        </section>

        {/* Footer note */}
        <div className="mt-6 flex items-start justify-center gap-2 text-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B89A65]"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M12 11v5m0-8h.01"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <p className="max-w-2xl text-[10px] leading-5 text-[#292820]/50">
            Portfolio demonstration — all customer details are fictional
            sample data. Analytics and customer segments are calculated
            from the available demo orders.
          </p>
        </div>
      </div>

      {/* Customer profile modal */}
      {selectedCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#292820]/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeCustomer();
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="customer-profile-title"
            className="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden border border-[#E9E1D5] bg-[#FCFAF6] shadow-2xl sm:max-h-[88vh]"
          >
            {/* Modal header */}
            <header className="flex items-start justify-between gap-4 border-b border-[#E9E1D5] bg-white px-5 py-5 sm:px-7 sm:py-6">
              <div className="min-w-0">
                <p className="mb-2 text-[9px] tracking-[0.22em] text-[#B89A65]">
                  CUSTOMER PROFILE / {selectedCustomer.id}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <h2
                    id="customer-profile-title"
                    className="font-serif text-2xl text-[#542B31] sm:text-3xl"
                  >
                    {selectedCustomer.name}
                  </h2>

                  <span
                    className={`border px-2 py-1 text-[8px] tracking-wider ${segmentStyle(
                      selectedCustomer.segment
                    )}`}
                  >
                    {selectedCustomer.segment.toUpperCase()}
                  </span>
                </div>

                <p className="mt-2 break-all text-xs text-[#292820]/55">
                  {selectedCustomer.email}
                </p>
              </div>

              <button
                type="button"
                onClick={closeCustomer}
                aria-label="Close customer profile"
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E9E1D5] text-[#542B31] transition hover:bg-[#F7F2E9]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {/* Customer metrics */}
              <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  {
                    label: "TOTAL ORDERS",
                    value: String(selectedCustomer.orders),
                  },
                  {
                    label: "TOTAL SPENT",
                    value: formatCurrency(selectedCustomer.spent),
                  },
                  {
                    label: "CUSTOMER SINCE",
                    value: formatDate(selectedCustomer.joined),
                  },
                  {
                    label: "LAST ORDER",
                    value: formatDate(selectedCustomer.lastOrderDate),
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="min-w-0 border border-[#E9E1D5] bg-white p-3 sm:p-4"
                  >
                    <p className="text-[8px] tracking-wider text-[#292820]/45">
                      {item.label}
                    </p>
                    <p className="mt-2 break-words font-serif text-lg text-[#542B31] sm:text-xl">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Contact information */}
              <section className="mb-7 border border-[#E9E1D5] bg-white px-4 py-2 sm:px-5">
                <p className="py-3 text-[9px] tracking-[0.2em] text-[#B89A65]">
                  CONTACT INFORMATION
                </p>

                <DetailRow
                  label="CUSTOMER NAME"
                  value={selectedCustomer.name}
                />
                <DetailRow
                  label="EMAIL ADDRESS"
                  value={selectedCustomer.email}
                />
                <DetailRow
                  label="PHONE NUMBER"
                  value={selectedCustomer.phone}
                />
                <DetailRow
                  label="CUSTOMER ID"
                  value={selectedCustomer.id}
                />
              </section>

              {/* Latest shipping address */}
              {selectedCustomer.orderHistory[0] && (
                <section className="mb-7 border border-[#E9E1D5] bg-white px-4 py-2 sm:px-5">
                  <p className="py-3 text-[9px] tracking-[0.2em] text-[#B89A65]">
                    LATEST SHIPPING ADDRESS
                  </p>

                  <DetailRow
                    label="RECIPIENT"
                    value={
                      selectedCustomer.orderHistory[0].shipping_address
                        .full_name
                    }
                  />
                  <DetailRow
                    label="PHONE"
                    value={
                      selectedCustomer.orderHistory[0].shipping_address
                        .phone
                    }
                  />
                  <DetailRow
                    label="ADDRESS"
                    value={
                      selectedCustomer.orderHistory[0].shipping_address
                        .address_line
                    }
                  />
                  <DetailRow
                    label="CITY / STATE"
                    value={[
                      selectedCustomer.orderHistory[0].shipping_address.city,
                      selectedCustomer.orderHistory[0].shipping_address.state,
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  />
                  <DetailRow
                    label="PINCODE"
                    value={
                      selectedCustomer.orderHistory[0].shipping_address
                        .pincode
                    }
                  />
                  <DetailRow
                    label="COUNTRY"
                    value={
                      selectedCustomer.orderHistory[0].shipping_address
                        .country
                    }
                  />
                </section>
              )}

              {/* Purchase history */}
              <section>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="mb-1 text-[9px] tracking-[0.2em] text-[#B89A65]">
                      PURCHASE RECORDS
                    </p>
                    <h3 className="font-serif text-2xl text-[#542B31]">
                      Order History
                    </h3>
                  </div>

                  <span className="text-[10px] text-[#292820]/45">
                    {selectedCustomer.orderHistory.length} total records
                  </span>
                </div>

                {selectedCustomer.orderHistory.length === 0 ? (
                  <div className="border border-[#E9E1D5] bg-white px-5 py-10 text-center">
                    <p className="font-serif text-xl text-[#542B31]">
                      No order history
                    </p>
                    <p className="mt-2 text-xs text-[#292820]/50">
                      No orders are associated with this customer.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {selectedCustomer.orderHistory.map((order) => (
                      <article
                        key={order.id}
                        className="overflow-hidden border border-[#E9E1D5] bg-white"
                      >
                        <div className="flex flex-col justify-between gap-3 border-b border-[#E9E1D5] bg-[#F7F2E9]/70 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
                          <div>
                            <p className="text-[9px] tracking-wider text-[#292820]/45">
                              ORDER NUMBER
                            </p>
                            <p className="mt-1 text-sm font-medium text-[#542B31]">
                              {order.order_number}
                            </p>
                            <p className="mt-1 text-[10px] text-[#292820]/50">
                              {formatDateTime(order.created_at)}
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                            <span
                              className={`inline-flex border px-2.5 py-1 text-[9px] tracking-wider ${statusStyle(
                                order.order_status
                              )}`}
                            >
                              {order.order_status.toUpperCase()}
                            </span>

                            <p className="font-serif text-lg text-[#542B31]">
                              {formatCurrency(
                                Number(order.total_amount) || 0
                              )}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3 p-4 sm:p-5">
                          {order.order_items.map((item, index) => (
                            <div
                              key={`${order.id}-${item.product_id}-${index}`}
                              className="flex items-start gap-3"
                            >
                              <div className="flex h-16 w-14 shrink-0 items-center justify-center overflow-hidden bg-[#F7F2E9]">
                                <img
                                  src={item.image}
                                  alt={item.product_name}
                                  className="h-full w-full object-contain"
                                  loading="lazy"
                                />
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-medium text-[#542B31]">
                                  {item.product_name}
                                </p>

                                <p className="mt-1 text-[10px] text-[#292820]/50">
                                  SKU: {item.sku}
                                </p>

                                {item.selected_variant && (
                                  <p className="mt-1 text-[10px] text-[#292820]/50">
                                    Variant: {item.selected_variant}
                                  </p>
                                )}

                                <p className="mt-1 text-[10px] text-[#292820]/60">
                                  {formatCurrency(item.unit_price)} ×{" "}
                                  {item.quantity}
                                </p>
                              </div>

                              <p className="shrink-0 text-xs font-medium text-[#542B31]">
                                {formatCurrency(
                                  item.unit_price * item.quantity
                                )}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-3 border-t border-[#E9E1D5] bg-[#FCFAF6] px-4 py-3 sm:px-5">
                          <div>
                            <p className="text-[8px] tracking-wider text-[#292820]/45">
                              PAYMENT METHOD
                            </p>
                            <p className="mt-1 text-xs text-[#542B31]">
                              {order.payment_method}
                            </p>
                          </div>

                          <div>
                            <p className="text-[8px] tracking-wider text-[#292820]/45">
                              PAYMENT STATUS
                            </p>
                            <p className="mt-1 text-xs text-[#542B31]">
                              {order.payment_status}
                            </p>
                          </div>

                          {order.order_status === "Cancelled" && (
                            <p className="col-span-2 text-[10px] leading-5 text-[#995454]">
                              This cancelled order is visible in the
                              purchase history but excluded from customer
                              purchase totals.
                            </p>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </div>

            <footer className="flex items-center justify-between gap-3 border-t border-[#E9E1D5] bg-white px-5 py-4 sm:px-7">
              <p className="text-[9px] text-[#292820]/40">
                FICTIONAL DEMO CUSTOMER DATA
              </p>

              <button
                type="button"
                onClick={closeCustomer}
                className="bg-[#542B31] px-6 py-3 text-[9px] tracking-[0.17em] text-white transition hover:bg-[#3F2025]"
              >
                CLOSE PROFILE
              </button>
            </footer>
          </section>
        </div>
      )}
    </main>
  );
}
