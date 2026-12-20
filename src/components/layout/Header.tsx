
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const navigation = [
  { label: "New Arrivals", href: "/shop?sort=newest", number: "01" },
  { label: "Banarasi", href: "/shop?category=banarasi", number: "02" },
  { label: "Paithani", href: "/shop?category=paithani", number: "03" },
  { label: "Organza", href: "/shop?category=organza", number: "04" },
  { label: "Handloom", href: "/shop?category=handloom", number: "05" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [isHeroArea, setIsHeroArea] = useState(true);

  const pathname = usePathname();
  const isHome = pathname === "/";
  const isTransparent = isHome && isHeroArea;

  const { cartCount, isLoaded: cartLoaded } = useCart();
  const { wishlistCount, isLoaded: wishlistLoaded } = useWishlist();

  const closeMenu = () => setMenuOpen(false);

  // Smart Header: transparent over hero, solid after hero.
  // Hide while scrolling down and reveal while scrolling up.
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const heroEnd = window.innerHeight - 80;

      setIsHeroArea(currentScrollY < heroEnd);

      const scrollDifference = currentScrollY - lastScrollY;

      if (menuOpen) {
        setHeaderVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY <= 10) {
        setHeaderVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      if (Math.abs(scrollDifference) < 6) {
        return;
      }

      if (scrollDifference > 0 && currentScrollY > 120) {
        setHeaderVisible(false);
      }

      if (scrollDifference < 0) {
        setHeaderVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);

    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, [menuOpen, pathname]);

  // Close menu with Escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Reset header after route change
  useEffect(() => {
    setMenuOpen(false);
    setHeaderVisible(true);
    setIsHeroArea(true);
  }, [pathname]);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 w-full transition-[transform,background-color,color] duration-300 ease-in-out ${
        headerVisible ? "translate-y-0" : "-translate-y-full"
      } ${
        isTransparent
          ? "bg-transparent text-white"
          : "bg-[#F7F2E9] text-[#292820] shadow-[0_3px_15px_rgba(41,40,32,0.06)]"
      }`}
    >
      {/* Announcement Bar */}
      <div
        className={`relative flex min-h-[30px] items-center justify-center overflow-hidden px-3 py-2 text-center text-[8px] font-medium tracking-[0.16em] sm:min-h-[34px] sm:text-[9px] sm:tracking-[0.24em] ${
          isTransparent
            ? "border-b border-white/15 bg-[#292820]/20 text-white"
            : "bg-[#542B31] text-[#F7F2E9]"
        }`}
      >
        <span>AN EXPRESSION OF INDIAN CRAFTSMANSHIP</span>
        <span className="mx-2 text-[#B89A65]">✳</span>
        <span className="hidden sm:inline">
          COMPLIMENTARY SHIPPING ABOVE ₹2,999
        </span>
        <span className="sm:hidden">
          FREE SHIPPING ABOVE ₹2,999
        </span>
      </div>

      {/* Main Masthead */}
      <div
        className={`mx-auto grid min-h-[72px] max-w-[1800px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:min-h-[86px] sm:px-7 lg:min-h-[104px] lg:px-12 xl:px-16 ${
          isTransparent
            ? "border-b border-white/20"
            : "border-b border-[#B89A65]/30"
        }`}
      >
        {/* Left: Menu / Search */}
        <div className="flex min-w-0 items-center justify-self-start">
          <button
            type="button"
            onClick={() => {
              setMenuOpen((previous) => !previous);
              setHeaderVisible(true);
            }}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className={`group flex h-11 items-center gap-2 transition-colors hover:text-[#B89A65] lg:hidden ${
              isTransparent ? "text-white" : "text-[#542B31]"
            }`}
          >
            <span className="flex w-[21px] flex-col items-start gap-[6px]">
              <span
                className={`h-px bg-current transition-all duration-300 ${
                  menuOpen
                    ? "w-[21px] translate-y-[3.5px] rotate-45"
                    : "w-[21px]"
                }`}
              />
              <span
                className={`h-px bg-current transition-all duration-300 ${
                  menuOpen
                    ? "w-[21px] -translate-y-[3.5px] -rotate-45"
                    : "w-[13px]"
                }`}
              />
            </span>

            <span className="hidden text-[9px] tracking-[0.17em] sm:inline">
              {menuOpen ? "CLOSE" : "MENU"}
            </span>
          </button>

          {/* Desktop Search */}
          <Link
            href="/search"
            className={`hidden items-center gap-2 text-[9px] font-medium tracking-[0.18em] transition-colors hover:text-[#B89A65] lg:flex ${
              isTransparent ? "text-white" : "text-[#292820]"
            }`}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              aria-hidden="true"
            >
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
            SEARCH
          </Link>
        </div>

        {/* Center: Brand Identity */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="VASUNDHARA home"
          className={`group flex min-w-0 flex-col items-center justify-center text-center ${
            isTransparent ? "text-white" : "text-[#542B31]"
          }`}
        >
          <span className="whitespace-nowrap font-serif text-[clamp(19px,3.3vw,37px)] font-medium leading-none tracking-[0.08em] transition-colors duration-300 group-hover:text-[#B89A65] sm:tracking-[0.13em]">
            VASUNDHARA
          </span>

          <span
            className={`mt-[7px] whitespace-nowrap text-[6px] font-medium tracking-[0.17em] sm:mt-[10px] sm:text-[8px] sm:tracking-[0.30em] ${
              isTransparent ? "text-[#E5CEAA]" : "text-[#8D7049]"
            }`}
          >
            ROOTED IN INDIA. COMPOSED FOR THE WORLD.
          </span>
        </Link>

        {/* Right: Account / Wishlist / Bag */}
        <div className="flex min-w-0 items-center justify-self-end gap-3 sm:gap-4 lg:gap-7">
          <Link
            href="/account"
            aria-label="My account"
            className={`hidden text-[9px] font-medium tracking-[0.16em] transition-colors hover:text-[#B89A65] lg:block ${
              isTransparent ? "text-white" : "text-[#292820]"
            }`}
          >
            ACCOUNT
          </Link>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label={`Wishlist with ${wishlistLoaded ? wishlistCount : 0} items`}
            className={`group flex items-center gap-1 transition-colors hover:text-[#B89A65] ${
              isTransparent ? "text-white" : "text-[#542B31]"
            }`}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:scale-110"
            >
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            </svg>

            <span className="min-w-[10px] text-[9px] tabular-nums">
              {wishlistLoaded ? wishlistCount : 0}
            </span>
          </Link>

          {/* Shopping Bag */}
          <Link
            href="/cart"
            aria-label={`Shopping bag with ${cartLoaded ? cartCount : 0} items`}
            className={`group flex items-center gap-1 text-[9px] font-medium tracking-[0.12em] transition-colors hover:text-[#B89A65] sm:text-[10px] ${
              isTransparent ? "text-white" : "text-[#542B31]"
            }`}
          >
            <span>BAG</span>
            <span
              className={`tabular-nums ${
                isTransparent ? "text-[#E5CEAA]" : "text-[#8D7049]"
              }`}
            >
              ({cartLoaded ? cartCount : 0})
            </span>
          </Link>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav
        aria-label="Main navigation"
        className={`hidden min-h-[48px] items-center justify-center gap-7 px-4 lg:flex xl:gap-12 ${
          isTransparent
            ? "border-b border-white/20"
            : "border-b border-[#B89A65]/20"
        }`}
      >
        {navigation.map((item) => (
          <Link
            key={item.number}
            href={item.href}
            className={`group relative flex h-[48px] items-center whitespace-nowrap text-[9px] font-medium tracking-[0.17em] transition-colors duration-300 xl:text-[10px] xl:tracking-[0.20em] ${
              isTransparent
                ? "text-white/90 hover:text-[#E5CEAA]"
                : "text-[#292820]/80 hover:text-[#542B31]"
            }`}
          >
            {item.label.toUpperCase()}

            <span
              className={`absolute bottom-0 left-0 h-px w-0 transition-all duration-500 group-hover:w-full ${
                isTransparent ? "bg-[#E5CEAA]" : "bg-[#542B31]"
              }`}
            />
          </Link>
        ))}
      </nav>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`absolute left-0 top-full w-full overflow-y-auto border-b border-[#B89A65]/30 bg-[#F7F2E9] text-[#292820] shadow-[0_20px_35px_rgba(41,40,32,0.10)] transition-all duration-500 ease-in-out lg:hidden ${
          menuOpen
            ? "visible max-h-[calc(100dvh-100px)] translate-y-0 opacity-100"
            : "invisible max-h-0 -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[700px] px-6 pb-9 pt-7 sm:px-10">
          {/* Menu Introduction */}
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-[8px] font-medium tracking-[0.24em] text-[#B89A65]">
                DISCOVER THE COLLECTION
              </p>

              <p className="mt-2 font-serif text-[22px] italic leading-none text-[#542B31]">
                The Unfolding World
              </p>
            </div>

            <span className="pb-1 text-[8px] tracking-[0.15em] text-[#292820]/40">
              EST. IN INDIA
            </span>
          </div>

          {/* Navigation Links */}
          <div className="border-t border-[#B89A65]/30">
            {navigation.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                onClick={closeMenu}
                className="group flex min-h-[66px] items-center justify-between gap-4 border-b border-[#B89A65]/30 py-3"
              >
                <span className="font-serif text-[28px] leading-tight text-[#542B31] transition-transform duration-300 group-hover:translate-x-2 sm:text-[34px]">
                  {item.label}
                </span>

                <span className="text-[9px] tracking-[0.16em] text-[#B89A65]">
                  {item.number}
                </span>
              </Link>
            ))}
          </div>

          {/* Secondary Links */}
          <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-5 text-[9px] font-medium tracking-[0.15em] text-[#292820]">
            <Link
              href="/search"
              onClick={closeMenu}
              className="transition-colors hover:text-[#B89A65]"
            >
              SEARCH COLLECTION
            </Link>

            <Link
              href="/account"
              onClick={closeMenu}
              className="transition-colors hover:text-[#B89A65]"
            >
              MY ACCOUNT
            </Link>

            <Link
              href="/wishlist"
              onClick={closeMenu}
              className="transition-colors hover:text-[#B89A65]"
            >
              WISHLIST ({wishlistLoaded ? wishlistCount : 0})
            </Link>

            <Link
              href="/cart"
              onClick={closeMenu}
              className="transition-colors hover:text-[#B89A65]"
            >
              SHOPPING BAG ({cartLoaded ? cartCount : 0})
            </Link>
          </div>

          {/* Menu Footer */}
          <div className="mt-9 border-t border-[#B89A65]/20 pt-5">
            <p className="font-serif text-[16px] italic text-[#542B31]/70">
              Rooted in India. Composed for the world.
            </p>

            <p className="mt-2 text-[7px] tracking-[0.20em] text-[#B89A65]">
              VASUNDHARA — THE ART OF INDIAN CRAFT
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
