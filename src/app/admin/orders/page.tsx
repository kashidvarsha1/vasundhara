
"use client";

import { useEffect, useMemo, useState } from "react";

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

const initialOrders: Order[] = [
  {
    id: "VS-1001",
    customer: "Aarohi Mehta",
    email: "aarohi@example.com",
    product: "Royal Banarasi Silk",
    date: "12 Dec 2026",
    amount: 8990,
    status: "Pending",
  },
  {
    id: "VS-1002",
    customer: "Meera Shah",
    email: "meera@example.com",
    product: "Paithani Heritage",
    date: "11 Dec 2026",
    amount: 12500,
    status: "Processing",
  },
  {
    id: "VS-1003",
    customer: "Ananya Rao",
    email: "ananya@example.com",
    product: "Soft Bloom Organza",
    date: "10 Dec 2026",
    amount: 5490,
    status: "Shipped",
  },
  {
    id: "VS-1004",
    customer: "Isha Desai",
    email: "isha@example.com",
    product: "Earth & Elegance",
    date: "09 Dec 2026",
    amount: 4290,
    status: "Delivered",
  },
];

const statuses: OrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const STORAGE_KEY = "vasundhara_demo_orders";

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved demo orders
  useEffect(() => {
    try {
      const savedOrders = localStorage.getItem(STORAGE_KEY);

      if (savedOrders) {
        const parsedOrders: unknown = JSON.parse(savedOrders);

        if (Array.isArray(parsedOrders)) {
          setOrders(parsedOrders as Order[]);
        }
      }
    } catch (error) {
      console.error("Unable to load orders:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save order changes
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch (error) {
      console.error("Unable to save orders:", error);
    }
  }, [orders, isLoaded]);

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

  function updateStatus(orderId: string, newStatus: OrderStatus) {
    setOrders((current) =>
      current.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  }

  function statusStyle(status: OrderStatus) {
    switch (status) {
      case "Delivered":
        return "bg-green-50 text-green-700";
      case "Shipped":
        return "bg-blue-50 text-blue-700";
      case "Processing":
        return "bg-amber-50 text-amber-700";
      case "Cancelled":
        return "bg-red-50 text-red-700";
      default:
        return "bg-[#F7F2E9] text-[#542B31]";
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
    },
    {
      label: "PENDING",
      value: String(pendingCount).padStart(2, "0"),
    },
    {
      label: "SHIPPED",
      value: String(shippedCount).padStart(2, "0"),
    },
    {
      label: "DELIVERED REVENUE",
      value: formatCurrency(totalRevenue),
    },
  ];

  if (!isLoaded) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F2E9] text-sm text-[#542B31]">
        Loading orders...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F2E9] px-5 py-10 text-[#292820] md:px-10 lg:px-14">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-3 text-[10px] tracking-[0.3em] text-[#B89A65]">
            VASUNDHARA ADMINISTRATION
          </p>

          <h1 className="font-serif text-4xl text-[#542B31] md:text-5xl">
            Order Management
          </h1>

          <p className="mt-3 text-sm text-[#292820]/60">
            View sample customer orders and manage their status.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {summaryCards.map((card) => (
            <div
              key={card.label}
              className="min-w-0 border border-[#E9E1D5] bg-white p-4 sm:p-6"
            >
              <p className="text-[9px] tracking-widest text-[#292820]/50 sm:text-[10px]">
                {card.label}
              </p>

              <p className="mt-3 break-words font-serif text-2xl text-[#542B31] sm:text-3xl">
                {card.value}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Status Overview */}
        <div className="mb-8 flex flex-wrap gap-3 text-xs">
          <span className="border border-[#E9E1D5] bg-white px-4 py-3">
            Processing: <strong>{processingCount}</strong>
          </span>

          <span className="border border-[#E9E1D5] bg-white px-4 py-3">
            Delivered: <strong>{deliveredCount}</strong>
          </span>

          <span className="border border-[#E9E1D5] bg-white px-4 py-3">
            Cancelled: <strong>{cancelledCount}</strong>
          </span>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 flex flex-col gap-4 border border-[#E9E1D5] bg-white p-4 md:flex-row">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order ID, customer or product..."
            aria-label="Search orders"
            className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none focus:ring-1 focus:ring-[#B89A65]"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter orders by status"
            className="border border-[#E9E1D5] bg-white px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-[#B89A65]"
          >
            <option value="All">All Orders</option>

            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Orders Table */}
        <div className="overflow-hidden border border-[#E9E1D5] bg-white">
          <div className="border-b border-[#E9E1D5] px-6 py-5">
            <h2 className="font-serif text-2xl text-[#542B31]">
              All Orders
            </h2>

            <p className="mt-1 text-xs text-[#292820]/50">
              Showing {filteredOrders.length} of {orders.length} orders
            </p>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="p-12 text-center text-sm text-[#292820]/60">
              No orders found. Try another search or filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#F7F2E9] text-[10px] tracking-widest text-[#292820]/60">
                  <tr>
                    <th className="px-6 py-4">ORDER</th>
                    <th className="px-6 py-4">CUSTOMER</th>
                    <th className="px-6 py-4">PRODUCT</th>
                    <th className="px-6 py-4">DATE</th>
                    <th className="px-6 py-4">AMOUNT</th>
                    <th className="px-6 py-4">STATUS</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E9E1D5]">
                  {filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="px-6 py-5 text-xs font-medium text-[#542B31]">
                        {order.id}
                      </td>

                      <td className="px-6 py-5">
                        <p className="text-sm">{order.customer}</p>
                        <p className="mt-1 text-xs text-[#292820]/50">
                          {order.email}
                        </p>
                      </td>

                      <td className="px-6 py-5 text-sm">
                        {order.product}
                      </td>

                      <td className="px-6 py-5 text-xs text-[#292820]/60">
                        {order.date}
                      </td>

                      <td className="px-6 py-5 text-sm">
                        {formatCurrency(order.amount)}
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex flex-col items-start gap-2">
                          <span
                            className={`px-3 py-1.5 text-[10px] ${statusStyle(order.status)}`}
                          >
                            {order.status}
                          </span>

                          <select
                            value={order.status}
                            onChange={(e) =>
                              updateStatus(
                                order.id,
                                e.target.value as OrderStatus
                              )
                            }
                            className="max-w-32 border border-[#E9E1D5] bg-white px-2 py-2 text-xs outline-none focus:ring-1 focus:ring-[#B89A65]"
                            aria-label={`Update status for ${order.id}`}
                          >
                            {statuses.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Demo Notice */}
        <p className="mt-6 text-center text-xs leading-6 text-[#292820]/50">
          Portfolio demonstration — all orders and customer details
          are fictional. Status updates are saved in this browser only.
          No real payments or deliveries are connected.
        </p>
      </div>
    </main>
  );
}
