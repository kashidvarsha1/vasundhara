
"use client";

import { useEffect, useMemo, useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import { useInventory } from "@/context/InventoryContext";
import { useWishlist } from "@/context/WishlistContext";
import ShopNowButton from "@/components/ui/ShopNowButton";
import StockBadge from "@/components/ui/StockBadge";

const categories = [
  { name: "All Sarees", value: "all" },
  { name: "Banarasi", value: "banarasi" },
  { name: "Paithani", value: "paithani" },
  { name: "Organza", value: "organza" },
  { name: "Handloom", value: "handloom" },
];

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "New Arrivals", value: "newest" },
  { label: "Price: Low to High", value: "low-high" },
  { label: "Price: High to Low", value: "high-low" },
  { label: "Name: A to Z", value: "name-a-z" },
  { label: "Name: Z to A", value: "name-z-a" },
];

function ProductListingContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { products, isLoaded } = useInventory();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const categoryParam = searchParams.get("category");
  const sortParam = searchParams.get("sort");

  const validCategory = categories.some(
    (category) => category.value === categoryParam
  )
    ? categoryParam!
    : "all";

  const validSort = sortOptions.some(
    (option) => option.value === sortParam
  )
    ? sortParam!
    : "featured";

  const [selectedCategory, setSelectedCategory] =
    useState(validCategory);

  const [sortBy, setSortBy] = useState(validSort);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Calculate maximum product price.
  const maxPriceLimit = useMemo(() => {
    const highestPrice = products.reduce(
      (highest, product) => Math.max(highest, product.price),
      0
    );

    return Math.ceil(Math.max(15000, highestPrice) / 500) * 500;
  }, [products]);

  const activeMaxPrice = maxPrice ?? maxPriceLimit;

  // Sync filters with URL parameters.
  useEffect(() => {
    setSelectedCategory(validCategory);
    setSortBy(validSort);
  }, [validCategory, validSort]);

  // Update URL filters.
  function updateUrlFilters(category: string, sort: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }

    if (sort === "featured") {
      params.delete("sort");
    } else {
      params.set("sort", sort);
    }

    const queryString = params.toString();

    router.replace(
      queryString ? `${pathname}?${queryString}` : pathname,
      { scroll: false }
    );
  }

  function handleCategoryChange(category: string) {
    setSelectedCategory(category);
    updateUrlFilters(category, sortBy);
  }

  function handleSortChange(sort: string) {
    setSortBy(sort);
    updateUrlFilters(selectedCategory, sort);
  }

  // Filter products.
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" ||
        product.category === selectedCategory;

      const matchesPrice = product.price <= activeMaxPrice;

      const matchesSearch =
        !query ||
        [
          product.name,
          product.categoryName,
          product.description,
          product.fabric,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [
    products,
    selectedCategory,
    activeMaxPrice,
    searchQuery,
  ]);

  // Sort products.
  const sortedProducts = useMemo(() => {
    const result = [...filteredProducts];

    switch (sortBy) {
      case "newest":
        return result.sort((a, b) =>
          b.id.localeCompare(a.id)
        );

      case "low-high":
        return result.sort((a, b) => a.price - b.price);

      case "high-low":
        return result.sort((a, b) => b.price - a.price);

      case "name-a-z":
        return result.sort((a, b) =>
          a.name.localeCompare(b.name)
        );

      case "name-z-a":
        return result.sort((a, b) =>
          b.name.localeCompare(a.name)
        );

      default:
        return result;
    }
  }, [filteredProducts, sortBy]);

  // Clear all filters.
  function clearFilters() {
    setSearchQuery("");
    setMaxPrice(null);
    setSelectedCategory("all");
    setSortBy("featured");

    updateUrlFilters("all", "featured");
  }

  if (!isLoaded) {
    return (
      <section className="px-5 py-24 text-center">
        <p className="font-serif text-2xl text-[#542B31]">
          Discovering the collection...
        </p>
      </section>
    );
  }

  return (
    <section className="px-5 pb-24 md:px-10">
      <div className="mx-auto max-w-[1440px]">

        {/* Search */}
        <div className="mx-auto mb-10 mt-6 max-w-2xl">
          <label
            htmlFor="product-search"
            className="mb-4 block text-[10px] font-medium tracking-[0.2em] text-[#542B31]"
          >
            FIND YOUR PERFECT DRAPE
          </label>

          <div className="flex items-center gap-4 border-b border-[#B89A65] pb-4 transition-colors duration-300 focus-within:border-[#542B31]">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 shrink-0 text-[#542B31]"
            >
              <circle
                cx="10.8"
                cy="10.8"
                r="6.8"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="m16 16 4.2 4.2"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>

            <input
              id="product-search"
              type="search"
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
              placeholder="Search sarees, collections, fabrics..."
              autoComplete="off"
              className="w-full bg-transparent py-2 text-sm text-[#542B31] outline-none placeholder:text-[#292820]/40 md:text-base"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="shrink-0 text-[10px] tracking-[0.15em] text-[#542B31] transition-colors hover:text-[#B89A65] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="border-y border-[#B89A65]/30 py-6">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-5 md:gap-x-10">
            {categories.map((category) => {
              const isActive =
                selectedCategory === category.value;

              return (
                <button
                  key={category.value}
                  type="button"
                  onClick={() =>
                    handleCategoryChange(category.value)
                  }
                  aria-pressed={isActive}
                  className={`border-b pb-2 text-[10px] font-medium tracking-[0.15em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65] ${
                    isActive
                      ? "border-[#542B31] text-[#542B31]"
                      : "border-transparent text-[#292820]/55 hover:text-[#542B31]"
                  }`}
                >
                  {category.name.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Price Filter and Sorting */}
        <div className="mt-9 grid grid-cols-1 gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-md">
            <div className="mb-4 flex items-center justify-between">
              <label
                htmlFor="price-range"
                className="text-[10px] font-medium tracking-[0.17em] text-[#542B31]"
              >
                FILTER BY PRICE
              </label>

              <span className="text-xs tabular-nums text-[#542B31]">
                UP TO ₹{activeMaxPrice.toLocaleString("en-IN")}
              </span>
            </div>

            <input
              id="price-range"
              type="range"
              min="0"
              max={maxPriceLimit}
              step="500"
              value={activeMaxPrice}
              onChange={(event) =>
                setMaxPrice(Number(event.target.value))
              }
              className="w-full cursor-pointer accent-[#542B31]"
            />

            <div className="mt-2 flex justify-between text-[10px] text-[#292820]/45">
              <span>₹0</span>
              <span>
                ₹{maxPriceLimit.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <label
              htmlFor="sort-products"
              className="text-[10px] font-medium tracking-[0.15em] text-[#292820]/55"
            >
              SORT BY
            </label>

            <select
              id="sort-products"
              value={sortBy}
              onChange={(event) =>
                handleSortChange(event.target.value)
              }
              className="max-w-[190px] cursor-pointer border-b border-[#B89A65] bg-transparent py-2 text-xs text-[#542B31] outline-none focus:border-[#542B31]"
            >
              {sortOptions.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Heading */}
        <div className="mb-8 mt-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#B89A65]/30 pb-5">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.2em] text-[#B89A65]">
              EXPLORE THE COLLECTION
            </p>

            <h2 className="font-serif text-3xl text-[#542B31] md:text-4xl">
              {
                categories.find(
                  (category) =>
                    category.value === selectedCategory
                )?.name
              }
            </h2>
          </div>

          <p className="text-[10px] tracking-[0.12em] text-[#292820]/55">
            {sortedProducts.length}{" "}
            {sortedProducts.length === 1
              ? "PRODUCT"
              : "PRODUCTS"}{" "}
            FOUND
          </p>
        </div>

        {/* Product Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">
            {sortedProducts.map((product) => {
              const wishlisted = isWishlisted(product.id);

              return (
                <article
                  key={product.id}
                  className="group min-w-0"
                >
                  {/* Product Image */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#E9E1D5]">
                    <Link
                      href={`/product/${product.slug}`}
                      aria-label={`View ${product.name}`}
                      className="absolute inset-0"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                    </Link>

                    {/* Wishlist - Top Right */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product)}
                      aria-label={
                        wishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      aria-pressed={wishlisted}
                      className="absolute right-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F2E9]/95 text-lg text-[#542B31] shadow-sm transition-all duration-300 hover:scale-110 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65] md:right-3 md:top-3 md:h-10 md:w-10 md:text-xl"
                    >
                      <span aria-hidden="true">
                        {wishlisted ? "♥" : "♡"}
                      </span>
                    </button>

                    {/* Shop Now - Bottom Right */}
                    <div className="absolute bottom-2 right-2 z-20 md:bottom-4 md:right-4">
                      <div className="origin-bottom-right scale-[0.78] md:scale-90">
                        <ShopNowButton
                          href={`/product/${product.slug}`}
                          className="w-auto"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="mt-3">
                    {/* Stock Badge - Outside Image */}
                    <div className="mb-3">
                      <StockBadge
                        stock={product.stock}
                        lowStockThreshold={
                          product.lowStockThreshold
                        }
                      />
                    </div>

                    <Link
                      href={`/product/${product.slug}`}
                      className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
                    >
                      <p className="text-[9px] font-medium tracking-[0.17em] text-[#B89A65]">
                        {product.categoryName}
                      </p>

                      <h3 className="mt-2 line-clamp-2 font-serif text-base leading-snug text-[#542B31] transition-colors duration-300 group-hover:text-[#B89A65] md:text-xl">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-sm text-[#292820]/80">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="border-y border-[#B89A65]/30 px-5 py-20 text-center">
            <p className="mb-5 text-[10px] tracking-[0.25em] text-[#B89A65]">
              NOTHING FOUND
            </p>

            <h3 className="font-serif text-3xl text-[#542B31] md:text-4xl">
              No sarees found
            </h3>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#292820]/55">
              We couldn't find a match for your selection.
              Try another search or adjust your filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-8 border border-[#542B31] px-8 py-3 text-[10px] font-medium tracking-[0.2em] text-[#542B31] transition-colors duration-300 hover:bg-[#542B31] hover:text-[#F7F2E9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
            >
              CLEAR ALL FILTERS
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default function ProductListing() {
  return (
    <Suspense
      fallback={
        <section className="px-5 py-24 text-center">
          <p className="font-serif text-2xl text-[#542B31]">
            Loading the collection...
          </p>
        </section>
      }
    >
      <ProductListingContent />
    </Suspense>
  );
}
