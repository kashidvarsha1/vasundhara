
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Dashboard", href: "/admin", icon: "▦" },
  { label: "Products", href: "/admin/products", icon: "◇" },
  { label: "Orders", href: "/admin/orders", icon: "▤" },
  { label: "Customers", href: "/admin/customers", icon: "♧" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#E9E1D5] bg-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:border-b-0 lg:border-r">
      {/* Brand */}
      <div className="border-b border-[#E9E1D5] px-5 py-5 sm:px-7 sm:py-7 lg:px-7 lg:py-8">
        <div className="flex items-center justify-between gap-3">
          <div>
            <Link
              href="/admin"
              className="font-serif text-xl tracking-[0.12em] text-[#542B31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65] sm:text-2xl"
            >
              VASUNDHARA
            </Link>

            <p className="mt-1.5 text-[8px] tracking-[0.25em] text-[#B89A65] sm:text-[9px]">
              ADMINISTRATION
            </p>
          </div>

          <span className="text-[9px] tracking-widest text-[#292820]/40 lg:hidden">
            ADMIN PANEL
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-3 py-3 sm:px-5 sm:py-5 lg:px-5 lg:py-7">
        <p className="mb-3 hidden px-3 text-[9px] tracking-[0.25em] text-[#292820]/40 lg:block">
          MAIN MENU
        </p>

        <nav
          aria-label="Admin navigation"
          className="grid grid-cols-4 gap-1.5 lg:flex lg:flex-col lg:gap-2"
        >
          {navigation.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-sm px-1 py-3 text-center transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65] sm:gap-1.5 lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:py-3 lg:text-left ${
                  isActive
                    ? "bg-[#542B31] text-white"
                    : "text-[#292820]/70 hover:bg-[#F7F2E9] hover:text-[#542B31]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="text-lg leading-none sm:text-xl"
                >
                  {item.icon}
                </span>

                <span className="truncate text-[9px] sm:text-[10px] lg:text-sm">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Storefront Link */}
      <div className="mt-auto hidden border-t border-[#E9E1D5] p-6 lg:block">
        <Link
          href="/"
          className="text-xs tracking-widest text-[#542B31] transition hover:text-[#B89A65] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
        >
          ← BACK TO STOREFRONT
        </Link>
      </div>

      <div className="border-t border-[#E9E1D5] px-4 py-3 text-center lg:hidden">
        <Link
          href="/"
          className="text-[9px] tracking-[0.15em] text-[#542B31] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
        >
          ← BACK TO STOREFRONT
        </Link>
      </div>
    </aside>
  );
}
