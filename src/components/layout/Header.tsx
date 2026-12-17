
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const navigation = [
  { label: "NEW ARRIVALS", href: "/shop?sort=newest" },
  { label: "BANARASI", href: "/shop?category=banarasi" },
  { label: "PAITHANI", href: "/shop?category=paithani" },
  { label: "ORGANZA", href: "/shop?category=organza" },
  { label: "HANDLOOM", href: "/shop?category=handloom" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartCount, isLoaded: cartLoaded } = useCart();

  const {
    wishlistCount,
    isLoaded: wishlistLoaded,
  } = useWishlist();

  return (
    <header className="w-full bg-ivory text-charcoal">
      {/* Announcement */}
      <div className="bg-wine px-4 py-2 text-center text-[10px] tracking-[0.18em] text-ivory sm:text-xs">
        COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹2,999
      </div>

      {/* Main Header */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-10">
        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="text-2xl text-wine lg:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="font-serif text-xl tracking-[0.12em] text-wine sm:text-3xl"
        >
          VASUNDHARA
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[11px] tracking-[0.12em] transition-colors hover:text-wine"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-3 text-xs sm:gap-4 sm:text-sm">
          <Link
            href="/search"
            aria-label="Search products"
            className="transition-colors hover:text-wine"
          >
            Search
          </Link>

          <Link
            href="/account"
            aria-label="My account"
            className="hidden transition-colors hover:text-wine sm:block"
          >
            Account
          </Link>

          <Link
            href="/wishlist"
            aria-label={`Wishlist with ${wishlistCount} items`}
            className="whitespace-nowrap transition-colors hover:text-wine"
          >
            ♡
            <span className="ml-1">
              ({wishlistLoaded ? wishlistCount : 0})
            </span>
          </Link>

          <Link
            href="/cart"
            aria-label={`Shopping bag with ${cartCount} items`}
            className="whitespace-nowrap transition-colors hover:text-wine"
          >
            Bag
            <span className="ml-1">
              ({cartLoaded ? cartCount : 0})
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-sand bg-ivory px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-sand pb-3 text-xs tracking-[0.18em] transition-colors hover:text-wine"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/account"
              onClick={() => setMenuOpen(false)}
              className="text-xs tracking-[0.18em] hover:text-wine"
            >
              MY ACCOUNT
            </Link>
          </div>
        </nav>
      )}

      <div className="hidden border-t border-sand lg:block" />
    </header>
  );
}
