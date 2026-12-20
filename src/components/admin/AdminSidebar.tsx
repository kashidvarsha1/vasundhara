
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Dashboard", href: "/admin", icon: "dashboard" },
  { label: "Products", href: "/admin/products", icon: "products" },
  { label: "Orders", href: "/admin/orders", icon: "orders" },
  { label: "Customers", href: "/admin/customers", icon: "customers" },
] as const;

type IconName = (typeof navigation)[number]["icon"];

function NavIcon({ name }: { name: IconName }) {
  const commonProps = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "dashboard":
      return (
        <svg {...commonProps}>
          <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1" />
        </svg>
      );

    case "products":
      return (
        <svg {...commonProps}>
          <path d="M4 8.5 12 4l8 4.5v8L12 21l-8-4.5v-8Z" />
          <path d="m4.5 8.5 7.5 4.2 7.5-4.2M12 12.7V21" />
        </svg>
      );

    case "orders":
      return (
        <svg {...commonProps}>
          <rect x="5" y="3.5" width="14" height="17" rx="1.5" />
          <path d="M9 8h6M9 12h6M9 16h3" />
        </svg>
      );

    case "customers":
      return (
        <svg {...commonProps}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.8 20v-1.5a6.2 6.2 0 0 1 12.4 0V20" />
          <path d="M16 5a3.5 3.5 0 0 1 0 6.8M18 14a5.5 5.5 0 0 1 3.2 5v1" />
        </svg>
      );
  }
}

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#E9E1D5] bg-white lg:sticky lg:top-0 lg:h-screen lg:w-[260px] lg:border-b-0 lg:border-r">

      {/* Brand */}
      <div className="border-b border-[#E9E1D5] px-5 py-5 sm:px-7 sm:py-7 lg:px-8 lg:py-9">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/admin"
            className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
          >
            <span className="block font-serif text-xl tracking-[0.12em] text-[#542B31] transition-colors group-hover:text-[#B89A65] sm:text-2xl">
              VASUNDHARA
            </span>

            <span className="mt-2 block text-[8px] font-medium tracking-[0.28em] text-[#B89A65] sm:text-[9px]">
              ADMINISTRATION
            </span>
          </Link>

          <span className="border border-[#E9E1D5] px-2.5 py-1.5 text-[8px] tracking-[0.18em] text-[#542B31]/65 lg:hidden">
            ADMIN
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-3 py-4 sm:px-5 sm:py-5 lg:px-5 lg:py-8">
        <p className="mb-4 hidden px-4 text-[9px] font-medium tracking-[0.24em] text-[#292820]/40 lg:block">
          STORE MANAGEMENT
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
                className={`group relative flex min-w-0 flex-col items-center justify-center gap-2 rounded-sm px-1 py-3.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65] lg:flex-row lg:justify-start lg:gap-3.5 lg:px-4 lg:py-3.5 lg:text-left ${
                  isActive
                    ? "bg-[#542B31] text-white"
                    : "text-[#292820]/65 hover:bg-[#F7F2E9] hover:text-[#542B31]"
                }`}
              >
                {/* Active indicator */}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 h-[2px] w-6 -translate-x-1/2 bg-[#B89A65] lg:bottom-3 lg:left-0 lg:top-3 lg:h-auto lg:w-[3px] lg:translate-x-0" />
                )}

                <span className="shrink-0">
                  <NavIcon name={item.icon} />
                </span>

                <span className="truncate text-[9px] font-medium tracking-wide sm:text-[10px] lg:text-[13px]">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Storefront Link */}
      <div className="mt-auto hidden border-t border-[#E9E1D5] px-7 py-7 lg:block">
        <Link
          href="/"
          className="group flex items-center gap-3 text-[10px] font-medium tracking-[0.16em] text-[#542B31] transition-colors hover:text-[#B89A65] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
        >
          <span className="text-base transition-transform duration-200 group-hover:-translate-x-1">
            ←
          </span>
          <span>BACK TO STOREFRONT</span>
        </Link>

        <p className="mt-5 text-[9px] tracking-wider text-[#292820]/35">
          VASUNDHARA · ADMIN PANEL
        </p>
      </div>

      {/* Mobile Storefront Link */}
      <div className="border-t border-[#E9E1D5] px-4 py-3.5 text-center lg:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[9px] font-medium tracking-[0.17em] text-[#542B31] transition-colors hover:text-[#B89A65] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
        >
          <span>←</span>
          BACK TO STOREFRONT
        </Link>
      </div>
    </aside>
  );
}
