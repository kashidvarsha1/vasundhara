
"use client";

import { useMemo, useState } from "react";

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: number;
  spent: number;
  joined: string;
};

const initialCustomers: Customer[] = [
  {
    id: "CU-001",
    name: "Aarohi Mehta",
    email: "aarohi@example.com",
    phone: "+91 98765 43210",
    orders: 3,
    spent: 18980,
    joined: "05 Dec 2026",
  },
  {
    id: "CU-002",
    name: "Meera Shah",
    email: "meera@example.com",
    phone: "+91 98765 12340",
    orders: 2,
    spent: 16990,
    joined: "03 Dec 2026",
  },
  {
    id: "CU-003",
    name: "Ananya Rao",
    email: "ananya@example.com",
    phone: "+91 98765 67890",
    orders: 1,
    spent: 5490,
    joined: "01 Dec 2026",
  },
  {
    id: "CU-004",
    name: "Isha Desai",
    email: "isha@example.com",
    phone: "+91 98765 09876",
    orders: 4,
    spent: 24990,
    joined: "28 Nov 2026",
  },
  {
    id: "CU-005",
    name: "Riya Kulkarni",
    email: "riya@example.com",
    phone: "+91 98765 56789",
    orders: 2,
    spent: 12480,
    joined: "25 Nov 2026",
  },
];

function formatCurrency(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function AdminCustomersPage() {
  const [search, setSearch] = useState("");

  const customers = initialCustomers;

  const filteredCustomers = useMemo(() => {
    const query = search.toLowerCase().trim();

    return customers.filter((customer) =>
      `${customer.name} ${customer.email} ${customer.phone} ${customer.id}`
        .toLowerCase()
        .includes(query)
    );
  }, [search]);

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
    },
    {
      label: "TOTAL ORDERS",
      value: String(totalOrders),
    },
    {
      label: "TOTAL CUSTOMER SPEND",
      value: formatCurrency(totalSpent),
    },
    {
      label: "AVERAGE SPEND",
      value: formatCurrency(Math.round(averageSpent)),
    },
  ];

  return (
    <main className="min-h-screen bg-[#F7F2E9] px-5 py-10 text-[#292820] md:px-10 lg:px-14">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <p className="mb-3 text-[10px] tracking-[0.3em] text-[#B89A65]">
            VASUNDHARA ADMINISTRATION
          </p>

          <h1 className="font-serif text-4xl text-[#542B31] md:text-5xl">
            Customer Management
          </h1>

          <p className="mt-3 text-sm text-[#292820]/60">
            View customer information and their shopping activity.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {summaryCards.map((card) => (
            <article
              key={card.label}
              className="min-w-0 border border-[#E9E1D5] bg-white p-4 sm:p-6"
            >
              <p className="text-[9px] tracking-widest text-[#292820]/50 sm:text-[10px]">
                {card.label}
              </p>

              <p className="mt-3 break-words font-serif text-2xl text-[#542B31] sm:text-3xl">
                {card.value}
              </p>
            </article>
          ))}
        </div>

        {/* Search */}
        <div className="mb-6 flex flex-col gap-4 border border-[#E9E1D5] bg-white p-4 sm:flex-row sm:items-center">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer name, email, phone or ID..."
            aria-label="Search customers"
            className="w-full bg-transparent px-3 py-3 text-sm outline-none focus:ring-1 focus:ring-[#B89A65]"
          />

          <span className="whitespace-nowrap text-[10px] tracking-widest text-[#292820]/50">
            {filteredCustomers.length} CUSTOMERS
          </span>
        </div>

        {/* Customer Table */}
        <div className="overflow-hidden border border-[#E9E1D5] bg-white">
          <div className="border-b border-[#E9E1D5] px-6 py-5">
            <h2 className="font-serif text-2xl text-[#542B31]">
              All Customers
            </h2>

            <p className="mt-1 text-xs text-[#292820]/50">
              Showing {filteredCustomers.length} of {customers.length} customers
            </p>
          </div>

          {filteredCustomers.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-serif text-2xl text-[#542B31]">
                No customers found
              </p>

              <p className="mt-2 text-sm text-[#292820]/60">
                Try searching with another name or email.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#F7F2E9] text-[10px] tracking-widest text-[#292820]/60">
                  <tr>
                    <th className="px-6 py-4">CUSTOMER</th>
                    <th className="px-6 py-4">CONTACT</th>
                    <th className="px-6 py-4">ORDERS</th>
                    <th className="px-6 py-4">TOTAL SPENT</th>
                    <th className="px-6 py-4">JOINED</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E9E1D5]">
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td className="px-6 py-5">
                        <p className="text-sm font-medium text-[#542B31]">
                          {customer.name}
                        </p>

                        <p className="mt-1 text-xs text-[#292820]/50">
                          {customer.id}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="text-sm">{customer.email}</p>

                        <p className="mt-1 text-xs text-[#292820]/50">
                          {customer.phone}
                        </p>
                      </td>

                      <td className="px-6 py-5 text-sm">
                        {customer.orders}
                      </td>

                      <td className="px-6 py-5 text-sm font-medium">
                        {formatCurrency(customer.spent)}
                      </td>

                      <td className="px-6 py-5 text-xs text-[#292820]/60">
                        {customer.joined}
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
          Portfolio demonstration — all customer records are fictional
          sample data. Real customer information will come from the
          database after authentication and backend integration.
        </p>
      </div>
    </main>
  );
}
