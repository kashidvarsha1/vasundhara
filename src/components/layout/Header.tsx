
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

const navigation = [
  { label: "Shop All", href: "/shop", number: "01" },
  { label: "New Arrivals", href: "/shop?sort=newest", number: "02" },
  { label: "Bestsellers", href: "/shop?sort=bestsellers", number: "03" },
];

const collections = [
  { label: "Banarasi", href: "/shop?category=banarasi" },
  { label: "Paithani", href: "/shop?category=paithani" },
  { label: "Organza", href: "/shop?category=organza" },
  { label: "Handloom", href: "/shop?category=handloom" },
];

const occasions = [
  { label: "Wedding", href: "/shop?occasion=wedding" },
  { label: "Festive", href: "/shop?occasion=festive" },
  { label: "Party & Celebration", href: "/shop?occasion=party" },
  { label: "Everyday Elegance", href: "/shop?occasion=everyday" },
];

type DropdownName = "collections" | "occasions" | null;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [isHeroArea, setIsHeroArea] = useState(true);
  const [mobileDropdown, setMobileDropdown] =
    useState<DropdownName>(null);
  const [desktopDropdown, setDesktopDropdown] =
    useState<DropdownName>(null);

  const pathname = usePathname();
  const isHome = pathname === "/";
  const isTransparent = isHome && isHeroArea;

  const desktopNavRef = useRef<HTMLElement>(null);

  const { cartCount, isLoaded: cartLoaded } = useCart();
  const { wishlistCount, isLoaded: wishlistLoaded } = useWishlist();

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileDropdown(null);
  };

  const closeDesktopDropdown = () => {
    setDesktopDropdown(null);
  };

  const toggleDesktopDropdown = (name: Exclude<DropdownName, null>) => {
    setDesktopDropdown((current) => (current === name ? null : name));
  };

  const toggleMobileDropdown = (name: Exclude<DropdownName, null>) => {
    setMobileDropdown((current) => (current === name ? null : name));
  };

  // Smart header: transparent over the homepage hero.
  // Hide while scrolling down and reveal while scrolling up.
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const heroEnd = window.innerHeight - 80;

      setIsHeroArea(currentScrollY < heroEnd);

      const scrollDifference = currentScrollY - lastScrollY;

      if (menuOpen || desktopDropdown) {
        setHeaderVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY <= 10) {
        setHeaderVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      if (Math.abs(scrollDifference) < 6) return;

      if (scrollDifference > 0 && currentScrollY > 120) {
        setHeaderVisible(false);
      }

      if (scrollDifference < 0) {
        setHeaderVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
      passive: true,
    });

    window.addEventListener("resize", updateHeader);

    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, [menuOpen, desktopDropdown, pathname]);

  // Lock background scrolling while mobile navigation is open.
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // Close menus with Escape.
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        closeDesktopDropdown();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Close desktop dropdown when clicking outside navigation.
  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        desktopNavRef.current &&
        !desktopNavRef.current.contains(event.target as Node)
      ) {
        setDesktopDropdown(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  // Reset navigation after route changes.
  useEffect(() => {
    setMenuOpen(false);
    setMobileDropdown(null);
    setDesktopDropdown(null);
    setHeaderVisible(true);
    setIsHeroArea(window.scrollY < window.innerHeight - 80);
  }, [pathname]);

  const headerTextColor = isTransparent
    ? "text-white"
    : "text-[#292820]";

  const dropdownLinkClass =
    "block px-5 py-3 text-[10px] font-medium tracking-[0.14em] text-[#542B31] transition-colors duration-200 hover:bg-[#E9E1D5] hover:pl-6 hover:text-[#542B31] focus-visible:bg-[#E9E1D5] focus-visible:outline-none";

  const mobileSubmenuLinkClass =
    "block border-b border-[#B89A65]/20 py-3 font-serif text-[19px] text-[#542B31] transition-colors duration-200 hover:bg-[#E9E1D5] hover:text-[#542B31] focus-visible:bg-[#E9E1D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B89A65] last:border-b-0";

  const chevronClass =
    "h-2 w-2 rotate-45 border-b border-r border-current transition-transform duration-300";

  const isActivePath = (href: string) => {
    if (href === "/about") return pathname === "/about";
    if (href === "/shop") return pathname === "/shop";
    return false;
  };

  const desktopLinkClass = (href: string) =>
    `group relative flex h-[48px] items-center whitespace-nowrap text-[9px] font-medium tracking-[0.15em] transition-colors duration-300 xl:text-[10px] xl:tracking-[0.18em] ${
      isTransparent
        ? "text-white/90 hover:text-[#E5CEAA]"
        : "text-[#292820]/80 hover:text-[#542B31]"
    }`;

  const desktopUnderlineClass = (href: string) =>
    `absolute bottom-0 left-0 h-px transition-all duration-300 ${
      isActivePath(href) ? "w-full" : "w-0 group-hover:w-full"
    } ${
      isTransparent ? "bg-[#E5CEAA]" : "bg-[#542B31]"
    }`;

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
              setMobileDropdown(null);
              setDesktopDropdown(null);
            }}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className={`group flex h-11 items-center gap-2 transition-colors hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65] lg:hidden ${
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
            aria-label="Search products"
            className={`hidden items-center gap-2 text-[9px] font-medium tracking-[0.18em] transition-colors hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65] lg:flex ${headerTextColor}`}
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
          onClick={() => {
            closeMenu();
            closeDesktopDropdown();
          }}
          aria-label="VASUNDHARA home"
          className={`group flex min-w-0 flex-col items-center justify-center text-center ${
            isTransparent ? "text-white" : "text-[#542B31]"
          }`}
        >
          <span className="whitespace-nowrap font-serif text-[clamp(19px,3.3vw,37px)] font-medium leading-none tracking-[0.08em] transition-colors duration-300 group-hover:text-[#B89A65] sm:tracking-[0.13em]">
            VASUNDHARA
          </span>

          <span
            className={`mt-[7px] whitespace-nowrap text-[6px] font-medium tracking-[0.17em] sm:mt-[10px] sm:text-[8px] sm:tracking-[0.30em] max-[360px]:hidden ${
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
            className={`hidden text-[9px] font-medium tracking-[0.16em] transition-colors hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65] lg:block ${headerTextColor}`}
          >
            ACCOUNT
          </Link>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label={`Wishlist with ${
              wishlistLoaded ? wishlistCount : 0
            } items`}
            className={`group flex items-center gap-1 transition-colors hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65] ${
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

            <span className="flex min-w-[18px] items-center justify-center rounded-full bg-[#B89A65] px-1 py-[2px] text-[8px] font-medium tabular-nums text-white transition-transform duration-300 group-hover:scale-110">
              {wishlistLoaded ? wishlistCount : 0}
            </span>
          </Link>

          {/* Shopping Bag */}
          <Link
            href="/cart"
            aria-label={`Shopping bag with ${
              cartLoaded ? cartCount : 0
            } items`}
            className={`group flex items-center gap-1 text-[9px] font-medium tracking-[0.12em] transition-colors hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65] sm:text-[10px] ${
              isTransparent ? "text-white" : "text-[#542B31]"
            }`}
          >
            <span>BAG</span>

            <span
              className={`flex min-w-[18px] items-center justify-center rounded-full px-1 py-[2px] text-[8px] tabular-nums ${
                isTransparent
                  ? "bg-[#B89A65] text-white"
                  : "bg-[#542B31] text-[#F7F2E9]"
              }`}
            >
              {cartLoaded ? cartCount : 0}
            </span>
          </Link>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav
        ref={desktopNavRef}
        aria-label="Main navigation"
        className={`hidden min-h-[48px] items-center justify-center gap-6 px-4 lg:flex xl:gap-9 ${
          isTransparent
            ? "border-b border-white/20"
            : "border-b border-[#B89A65]/20"
        }`}
      >
        {navigation.map((item) => (
          <Link
            key={item.number}
            href={item.href}
            aria-current={isActivePath(item.href) ? "page" : undefined}
            className={desktopLinkClass(item.href)}
            onClick={closeDesktopDropdown}
          >
            {item.label.toUpperCase()}

            <span className={desktopUnderlineClass(item.href)} />
          </Link>
        ))}

        {/* Collections Dropdown */}
        <div className="group relative flex h-[48px] items-center">
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={desktopDropdown === "collections"}
            aria-controls="desktop-collections-menu"
            onClick={() => toggleDesktopDropdown("collections")}
            className={`flex h-full items-center gap-2 whitespace-nowrap text-[9px] font-medium tracking-[0.15em] transition-colors hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#B89A65] xl:text-[10px] xl:tracking-[0.18em] ${
              desktopDropdown === "collections"
                ? "text-[#B89A65]"
                : isTransparent
                  ? "text-white/90"
                  : "text-[#292820]/80"
            }`}
          >
            COLLECTIONS
            <span
              className={`${chevronClass} ${
                desktopDropdown === "collections" ? "rotate-[225deg]" : ""
              }`}
            />
          </button>

          <div
            id="desktop-collections-menu"
            aria-hidden={desktopDropdown !== "collections"}
            className={`absolute left-1/2 top-full z-50 w-[220px] -translate-x-1/2 border border-[#B89A65]/30 bg-[#F7F2E9] py-2 shadow-[0_15px_30px_rgba(41,40,32,0.12)] transition-all duration-200 ${
              desktopDropdown === "collections"
                ? "visible translate-y-0 opacity-100"
                : "invisible translate-y-2 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
            }`}
          >
            <p className="px-5 pb-2 pt-3 text-[8px] font-medium tracking-[0.2em] text-[#B89A65]">
              EXPLORE BY CRAFT
            </p>

            {collections.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeDesktopDropdown}
                tabIndex={desktopDropdown === "collections" ? 0 : -1}
                className={dropdownLinkClass}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Shop by Occasion Dropdown */}
        <div className="group relative flex h-[48px] items-center">
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={desktopDropdown === "occasions"}
            aria-controls="desktop-occasions-menu"
            onClick={() => toggleDesktopDropdown("occasions")}
            className={`flex h-full items-center gap-2 whitespace-nowrap text-[9px] font-medium tracking-[0.15em] transition-colors hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#B89A65] xl:text-[10px] xl:tracking-[0.18em] ${
              desktopDropdown === "occasions"
                ? "text-[#B89A65]"
                : isTransparent
                  ? "text-white/90"
                  : "text-[#292820]/80"
            }`}
          >
            SHOP BY OCCASION
            <span
              className={`${chevronClass} ${
                desktopDropdown === "occasions" ? "rotate-[225deg]" : ""
              }`}
            />
          </button>

          <div
            id="desktop-occasions-menu"
            aria-hidden={desktopDropdown !== "occasions"}
            className={`absolute left-1/2 top-full z-50 w-[240px] -translate-x-1/2 border border-[#B89A65]/30 bg-[#F7F2E9] py-2 shadow-[0_15px_30px_rgba(41,40,32,0.12)] transition-all duration-200 ${
              desktopDropdown === "occasions"
                ? "visible translate-y-0 opacity-100"
                : "invisible translate-y-2 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100"
            }`}
          >
            <p className="px-5 pb-2 pt-3 text-[8px] font-medium tracking-[0.2em] text-[#B89A65]">
              FIND YOUR PERFECT DRAPE
            </p>

            {occasions.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeDesktopDropdown}
                tabIndex={desktopDropdown === "occasions" ? 0 : -1}
                className={dropdownLinkClass}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Our Story */}
        <Link
          href="/about"
          aria-current={pathname === "/about" ? "page" : undefined}
          onClick={closeDesktopDropdown}
          className={desktopLinkClass("/about")}
        >
          OUR STORY
          <span className={desktopUnderlineClass("/about")} />
        </Link>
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

          <nav aria-label="Mobile navigation">
            <div className="border-t border-[#B89A65]/30">
              {/* Main Links */}
              {navigation.map((item) => (
                <Link
                  key={item.number}
                  href={item.href}
                  onClick={closeMenu}
                  className="group flex min-h-[62px] items-center justify-between gap-4 border-b border-[#B89A65]/30 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B89A65]"
                >
                  <span className="font-serif text-[28px] leading-tight text-[#542B31] transition-transform duration-300 group-hover:translate-x-2 sm:text-[34px]">
                    {item.label}
                  </span>

                  <span className="text-[9px] tracking-[0.16em] text-[#B89A65]">
                    {item.number}
                  </span>
                </Link>
              ))}

              {/* Collections Accordion */}
              <div className="border-b border-[#B89A65]/30">
                <button
                  type="button"
                  aria-expanded={mobileDropdown === "collections"}
                  aria-controls="mobile-collections-menu"
                  onClick={() => toggleMobileDropdown("collections")}
                  className="flex min-h-[62px] w-full items-center justify-between gap-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B89A65]"
                >
                  <span className="font-serif text-[28px] leading-tight text-[#542B31] sm:text-[34px]">
                    Collections
                  </span>

                  <span
                    className={`text-[15px] text-[#B89A65] transition-transform duration-300 ${
                      mobileDropdown === "collections" ? "rotate-180" : ""
                    }`}
                  >
                    ↓
                  </span>
                </button>

                <div
                  id="mobile-collections-menu"
                  aria-hidden={mobileDropdown !== "collections"}
                  className={`grid transition-all duration-300 ${
                    mobileDropdown === "collections"
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mx-1 mb-4 rounded-sm border border-[#B89A65]/25 bg-[#E9E1D5]/55 px-4 py-3">
                      <p className="mb-2 text-[8px] font-semibold tracking-[0.2em] text-[#8D7049]">
                        EXPLORE BY CRAFT
                      </p>

                      {collections.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={closeMenu}
                          tabIndex={mobileDropdown === "collections" ? 0 : -1}
                          className={mobileSubmenuLinkClass}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Shop by Occasion Accordion */}
              <div className="border-b border-[#B89A65]/30">
                <button
                  type="button"
                  aria-expanded={mobileDropdown === "occasions"}
                  aria-controls="mobile-occasions-menu"
                  onClick={() => toggleMobileDropdown("occasions")}
                  className="flex min-h-[62px] w-full items-center justify-between gap-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B89A65]"
                >
                  <span className="font-serif text-[28px] leading-tight text-[#542B31] sm:text-[34px]">
                    Shop by Occasion
                  </span>

                  <span
                    className={`text-[15px] text-[#B89A65] transition-transform duration-300 ${
                      mobileDropdown === "occasions" ? "rotate-180" : ""
                    }`}
                  >
                    ↓
                  </span>
                </button>

                <div
                  id="mobile-occasions-menu"
                  aria-hidden={mobileDropdown !== "occasions"}
                  className={`grid transition-all duration-300 ${
                    mobileDropdown === "occasions"
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mx-1 mb-4 rounded-sm border border-[#B89A65]/25 bg-[#E9E1D5]/55 px-4 py-3">
                      <p className="mb-2 text-[8px] font-semibold tracking-[0.2em] text-[#8D7049]">
                        FIND YOUR PERFECT DRAPE
                      </p>

                      {occasions.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={closeMenu}
                          tabIndex={mobileDropdown === "occasions" ? 0 : -1}
                          className={mobileSubmenuLinkClass}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Our Story */}
              <Link
                href="/about"
                onClick={closeMenu}
                className="group flex min-h-[62px] items-center justify-between gap-4 border-b border-[#B89A65]/30 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B89A65]"
              >
                <span className="font-serif text-[28px] leading-tight text-[#542B31] transition-transform duration-300 group-hover:translate-x-2 sm:text-[34px]">
                  Our Story
                </span>

                <span className="text-[9px] tracking-[0.16em] text-[#B89A65]">
                  04
                </span>
              </Link>
            </div>
          </nav>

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
