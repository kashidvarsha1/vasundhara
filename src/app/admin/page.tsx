
"use client";

import Link from "next/link";
import { useInventory } from "@/context/InventoryContext";

const recentOrders = [
  {
    id: "#VS1001",
    customer: "Aarohi Mehta",
    product: "Royal Banarasi Silk",
    amount: "₹8,990",
    status: "Delivered",
  },
  {
    id: "#VS1002",
    customer: "Meera Shah",
    product: "Paithani Heritage",
    amount: "₹12,500",
    status: "Processing",
  },
  {
    id: "#VS1003",
    customer: "Ananya Rao",
    product: "Soft Bloom Organza",
    amount: "₹5,490",
    status: "Pending",
  },
  {
    id: "#VS1004",
    customer: "Riya Patil",
    product: "Earth & Elegance",
    amount: "₹4,290",
    status: "Delivered",
  },
];

export default function AdminDashboard() {
  const { products, isLoaded } = useInventory();

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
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

  const stats = [
    {
      label: "TOTAL PRODUCTS",
      value: isLoaded ? String(totalProducts).padStart(2, "0") : "—",
      note: "Current inventory",
    },
    {
      label: "TOTAL STOCK UNITS",
      value: isLoaded ? String(totalStock) : "—",
      note: "Available inventory units",
    },
    {
      label: "LOW STOCK PRODUCTS",
      value: isLoaded ? String(lowStockProducts).padStart(2, "0") : "—",
      note: "Products needing attention",
    },
    {
      label: "OUT OF STOCK",
      value: isLoaded ? String(outOfStockProducts).padStart(2, "0") : "—",
      note: "Currently unavailable",
    },
  ];

  return (
    <main className="min-h-screen min-w-0 bg-[#F7F2E9] px-4 py-6 text-[#292820] sm:px-6 sm:py-8 md:px-10 md:py-10">
      {/* Top Bar */}
      <div className="flex flex-col gap-5 border-b border-[#B89A65]/30 pb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-7">
        <div className="min-w-0">
          <p className="text-[8px] tracking-[0.25em] text-[#B89A65] sm:text-[9px] sm:tracking-[0.3em]">
            VASUNDHARA / OVERVIEW
          </p>

          <h1 className="mt-2 font-serif text-4xl text-[#542B31] sm:mt-3 sm:text-5xl">
            Dashboard
          </h1>
        </div>

        <div className="flex items-center justify-between border-t border-[#B89A31]/20 pt-4 sm:block sm:border-0 sm:pt-0 sm:text-right">
          <p className="font-serif text-lg text-[#542B31]">
            Administrator
          </p>
          <p className="text-[9px] tracking-widest text-[#292820]/50">
            DEMO ACCOUNT
          </p>
        </div>
      </div>

      {/* Welcome */}
      <div className="mt-7 sm:mt-9">
        <h2 className="font-serif text-2xl text-[#542B31] sm:text-3xl">
          Welcome back, Admin.
        </h2>

        <p className="mt-2 max-w-lg text-xs leading-6 text-[#292820]/55">
          Here's an overview of your store's inventory and sample activity.
        </p>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 xl:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="flex min-w-0 flex-col justify-between border border-[#B89A65]/35 bg-white/40 p-3 sm:p-5 lg:p-6"
          >
            <p className="text-[8px] leading-4 tracking-[0.12em] text-[#292820]/55 sm:text-[9px] sm:tracking-[0.2em]">
              {stat.label}
            </p>

            <p className="mt-4 font-serif text-3xl text-[#542B31] sm:mt-5 sm:text-4xl">
              {stat.value}
            </p>

            <p className="mt-2 text-[9px] leading-4 text-[#B89A65] sm:mt-3 sm:text-[10px]">
              {stat.note}
            </p>
          </article>
        ))}
      </div>

      {/* Recent Orders */}
      <section className="mt-8 min-w-0 border border-[#B89A65]/35 bg-white/20 sm:mt-12">
        <div className="flex flex-col gap-3 border-b border-[#B89A65]/30 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6">
          <div>
            <h2 className="font-serif text-2xl text-[#542B31]">
              Recent Orders
            </h2>

            <p className="mt-1 text-[10px] text-[#292820]/50">
              Illustrative order records
            </p>
          </div>

          <Link
            href="/admin/orders"
            className="self-start text-[9px] tracking-widest text-[#542B31] underline underline-offset-4 transition hover:text-[#B89A65] sm:self-auto"
          >
            VIEW ALL ORDERS →
          </Link>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[620px] text-left">
            <thead>
              <tr className="border-b border-[#B89A65]/25 text-[9px] tracking-widest text-[#292820]/50">
                <th className="px-4 py-4 font-normal sm:px-6">ORDER ID</th>
                <th className="px-4 py-4 font-normal sm:px-6">CUSTOMER</th>
                <th className="px-4 py-4 font-normal sm:px-6">PRODUCT</th>
                <th className="px-4 py-4 font-normal sm:px-6">AMOUNT</th>
                <th className="px-4 py-4 font-normal sm:px-6">STATUS</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-[#B89A65]/15 text-xs last:border-0"
                >
                  <td className="whitespace-nowrap px-4 py-5 text-[#542B31] sm:px-6">
                    {order.id}
                  </td>

                  <td className="whitespace-nowrap px-4 py-5 sm:px-6">
                    {order.customer}
                  </td>

                  <td className="whitespace-nowrap px-4 py-5 sm:px-6">
                    {order.product}
                  </td>

                  <td className="whitespace-nowrap px-4 py-5 sm:px-6">
                    {order.amount}
                  </td>

                  <td className="whitespace-nowrap px-4 py-5 sm:px-6">
                    <span className="text-[10px] text-[#542B31]">
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="border-t border-[#B89A65]/20 px-4 py-3 text-[9px] text-[#292820]/45 sm:px-6">
          Swipe horizontally to view all order details.
        </p>
      </section>

      {/* Demo Notice */}
      <p className="mx-auto mt-7 max-w-xl text-center text-[9px] leading-5 text-[#292820]/45 sm:mt-8 sm:text-[10px] sm:leading-6">
        Portfolio demonstration — inventory statistics are based on
        your current browser demo inventory. Orders are fictional
        sample data. No real customer or transaction records are connected.
      </p>
    </main>
  );
}
