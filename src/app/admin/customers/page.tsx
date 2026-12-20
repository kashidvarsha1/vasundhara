
"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase/client";

type OrderRow = {
  id: string;
  customer_name: string;
  email: string;
  phone: string;
  total_amount: number | string;
  order_status: string;
  created_at: string;
};

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: number;
  spent: number;
  joined: string;
  latestOrder: number;
};

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
}

function formatDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function AdminCustomersPage() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch actual customer information from Supabase orders.
  useEffect(() => {
    let isActive = true;

    async function fetchCustomers() {
      setLoading(true);
      setError("");

      const { data, error: fetchError } = await supabase
        .from("orders")
        .select(
          `
            id,
            customer_name,
            email,
            phone,
            total_amount,
            order_status,
            created_at
          `
        )
        .order("created_at", { ascending: false });

      if (!isActive) return;

      if (fetchError) {
        console.error("Unable to fetch customers:", fetchError);
        setError(
          "We couldn't load customer information. Please refresh the page."
        );
        setOrders([]);
        setLoading(false);
        return;
      }

      setOrders((data ?? []) as OrderRow[]);
      setLoading(false);
    }

    fetchCustomers();

    return () => {
      isActive = false;
    };
  }, []);

  // Group orders by email to calculate customer statistics.
  const customers = useMemo(() => {
    const customerMap = new Map<string, Customer>();

    orders.forEach((order) => {
      const email = order.email.trim().toLowerCase();

      if (!email) return;

      const orderDate = new Date(order.created_at).getTime();
      const validOrderDate = Number.isNaN(orderDate) ? 0 : orderDate;
      const isCancelled =
        order.order_status?.toLowerCase() === "cancelled";

      const existingCustomer = customerMap.get(email);

      if (!existingCustomer) {
        customerMap.set(email, {
          id: "",
          name: order.customer_name,
          email: order.email,
          phone: order.phone,
          orders: isCancelled ? 0 : 1,
          spent: isCancelled ? 0 : Number(order.total_amount) || 0,
          joined: order.created_at,
          latestOrder: validOrderDate,
        });

        return;
      }

      // Count and calculate spending only for non-cancelled orders.
      if (!isCancelled) {
        existingCustomer.orders += 1;
        existingCustomer.spent += Number(order.total_amount) || 0;
      }

      // Keep the earliest order date as the customer joining date.
      if (
        new Date(order.created_at).getTime() <
        new Date(existingCustomer.joined).getTime()
      ) {
        existingCustomer.joined = order.created_at;
      }

      // Keep the latest order's contact information.
      if (validOrderDate > existingCustomer.latestOrder) {
        existingCustomer.name = order.customer_name;
        existingCustomer.phone = order.phone;
        existingCustomer.email = order.email;
        existingCustomer.latestOrder = validOrderDate;
      }
    });

    return Array.from(customerMap.values())
      .sort((a, b) => b.latestOrder - a.latestOrder)
      .map((customer, index) => ({
        ...customer,
        id: `CU-${String(index + 1).padStart(3, "0")}`,
      }));
  }, [orders]);

  const filteredCustomers = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return customers;

    return customers.filter((customer) =>
      `${customer.name} ${customer.email} ${customer.phone} ${customer.id}`
        .toLowerCase()
        .includes(query)
    );
  }, [customers, search]);

  const totalOrders = customers.reduce(
    (total, customer) => total + customer.orders,
    0
  );

  const totalSpent = customers.reduce(
    (total, customer) => total + customer.spent,
    0
  );

  const averageSpent =
    customers.length > 0 ? totalSpent / customers.length : 0;

  const summaryCards = [
    {
      label: "TOTAL CUSTOMERS",
      value: customers.length.toString().padStart(2, "0"),
      detail: "Unique customer emails",
    },
    {
      label: "TOTAL ORDERS",
      value: String(totalOrders),
      detail: "Excluding cancelled orders",
    },
    {
      label: "TOTAL CUSTOMER SPEND",
      value: formatCurrency(totalSpent),
      detail: "Combined purchase value",
    },
    {
      label: "AVERAGE SPEND",
      value: formatCurrency(Math.round(averageSpent)),
      detail: "Per customer",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F7F2E9] px-5 py-8 text-[#292820] sm:px-8 md:px-10 md:py-10 lg:px-14">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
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
                Understand your customer base and keep track of their
                shopping activity.
              </p>
            </div>

            <p className="text-[9px] tracking-[0.2em] text-[#292820]/40">
              CUSTOMER OVERVIEW
            </p>
          </div>
        </header>

        {/* Summary Cards */}
        <section
          aria-label="Customer statistics"
          className="mb-9 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4 lg:gap-4"
        >
          {summaryCards.map((card) => (
            <article
              key={card.label}
              className="relative min-w-0 overflow-hidden border border-[#E9E1D5] bg-white p-5 sm:p-6"
            >
              <div className="absolute left-0 top-0 h-[2px] w-full bg-[#B89A65]" />

              <p className="text-[9px] tracking-[0.16em] text-[#292820]/50 sm:text-[10px]">
                {card.label}
              </p>

              <p className="mt-4 break-words font-serif text-2xl text-[#542B31] sm:text-3xl">
                {card.value}
              </p>

              <p className="mt-2 text-[11px] text-[#292820]/45">
                {card.detail}
              </p>
            </article>
          ))}
        </section>

        {/* Customer Directory */}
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

          {/* Search */}
          <div className="border-b border-[#E9E1D5] bg-[#FCFAF6] p-4 sm:px-7 sm:py-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 flex-1 items-center border border-[#E9E1D5] bg-white px-3 transition focus-within:border-[#B89A65] sm:max-w-xl">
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
                  onChange={(e) => setSearch(e.target.value)}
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

              <p className="text-[9px] tracking-[0.15em] text-[#292820]/45">
                {filteredCustomers.length} RESULTS FOUND
              </p>
            </div>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="px-5 py-20 text-center">
              <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-[#E9E1D5] border-t-[#542B31]" />

              <p className="mt-5 text-xs tracking-wider text-[#292820]/50">
                LOADING CUSTOMER RECORDS...
              </p>
            </div>
          ) : error ? (
            /* Error */
            <div className="px-5 py-16 text-center">
              <h3 className="font-serif text-2xl text-[#542B31]">
                Unable to load customers
              </h3>

              <p className="mt-2 text-sm text-[#292820]/55">
                {error}
              </p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-5 border-b border-[#B89A65] pb-1 text-[10px] tracking-[0.15em] text-[#542B31] transition hover:text-[#B89A65]"
              >
                TRY AGAIN
              </button>
            </div>
          ) : filteredCustomers.length === 0 ? (
            /* Empty State */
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
                  ? "Customer records will appear here when orders are placed."
                  : "Try another name, email address, phone number or customer ID."}
              </p>

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-5 border-b border-[#B89A65] pb-1 text-[10px] tracking-[0.15em] text-[#542B31] transition hover:text-[#B89A65]"
                >
                  CLEAR SEARCH
                </button>
              )}
            </div>
          ) : (
            /* Customer Table */
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#F7F2E9]">
                  <tr className="text-[9px] tracking-[0.16em] text-[#292820]/55">
                    <th scope="col" className="px-6 py-4 font-medium sm:px-7">
                      CUSTOMER
                    </th>
                    <th scope="col" className="px-6 py-4 font-medium">
                      CONTACT DETAILS
                    </th>
                    <th scope="col" className="px-6 py-4 font-medium">
                      ORDERS
                    </th>
                    <th scope="col" className="px-6 py-4 font-medium">
                      TOTAL SPENT
                    </th>
                    <th scope="col" className="px-6 py-4 font-medium">
                      CUSTOMER SINCE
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

                          <div>
                            <p className="text-sm font-medium text-[#542B31]">
                              {customer.name}
                            </p>

                            <p className="mt-1 text-[10px] tracking-wider text-[#292820]/40">
                              {customer.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <p className="text-xs text-[#292820]">
                          {customer.email}
                        </p>

                        <p className="mt-1.5 text-xs text-[#292820]/50">
                          {customer.phone}
                        </p>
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
                        {formatDate(customer.joined)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer */}
          {!loading && !error && filteredCustomers.length > 0 && (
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

        {/* Demo Notice */}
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
            Portfolio demonstration — customer records are generated
            from actual orders placed on this demo store.
          </p>
        </div>
      </div>
    </main>
  );
}
