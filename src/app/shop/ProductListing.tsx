
"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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

function ProductListingContent() {
  const searchParams = useSearchParams();

  const { products, isLoaded } = useInventory();

  const categoryParam = searchParams.get("category");
  const sortParam = searchParams.get("sort");

  const validCategory = categories.some(
    (category) => category.value === categoryParam
  )
    ? categoryParam!
    : "all";

  const validSort = [
    "featured",
    "newest",
    "low-high",
    "high-low",
    "name-a-z",
    "name-z-a",
  ].includes(sortParam || "")
    ? sortParam!
    : "featured";

  const [selectedCategory, setSelectedCategory] = useState(validCategory);
  const [sortBy, setSortBy] = useState(validSort);
  const [maxPrice, setMaxPrice] = useState(15000);
  const [searchQuery, setSearchQuery] = useState("");

  const { toggleWishlist, isWishlisted } = useWishlist();

  // Sync filters whenever URL parameters change.
  useEffect(() => {
    setSelectedCategory(validCategory);
    setSortBy(validSort);
  }, [validCategory, validSort]);

  // Filter products using shared inventory data.
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    const matchesPrice = product.price <= maxPrice;

    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.categoryName.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.fabric.toLowerCase().includes(query);

    return matchesCategory && matchesPrice && matchesSearch;
  });

  // Sort products using string-based IDs.
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return b.id.localeCompare(a.id);

      case "low-high":
        return a.price - b.price;

      case "high-low":
        return b.price - a.price;

      case "name-a-z":
        return a.name.localeCompare(b.name);

      case "name-z-a":
        return b.name.localeCompare(a.name);

      default:
        return a.id.localeCompare(b.id);
    }
  });

  // Clear all filters.
  const clearFilters = () => {
    setSearchQuery("");
    setMaxPrice(15000);
    setSelectedCategory("all");
    setSortBy("featured");
  };

  if (!isLoaded) {
    return (
      <section className="px-5 py-20 text-center text-sm text-[#542B31]">
        Loading sarees...
      </section>
    );
  }

  return (
    <section className="px-5 pb-20 md:px-10">
      <div className="mx-auto max-w-[1440px]">
        {/* Search */}
        <div className="mx-auto mb-8 mt-8 max-w-xl">
          <label
            htmlFor="product-search"
            className="mb-3 block text-[10px] tracking-[0.2em] text-[#542B31]"
          >
            FIND YOUR PERFECT DRAPE
          </label>

          <div className="flex items-center border-b border-[#B89A65]">
            <span className="mr-3 text-lg text-[#542B31]">⌕</span>

            <input
              id="product-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search sarees, collections, fabrics..."
              className="w-full bg-transparent py-3 text-sm text-[#292820] outline-none placeholder:text-[#292820]/40"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="ml-2 text-sm text-[#542B31]"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 border-y border-[#B89A65]/30 py-6 md:gap-8">
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              onClick={() => setSelectedCategory(category.value)}
              aria-pressed={selectedCategory === category.value}
              className={`text-[10px] tracking-[0.15em] transition-colors ${
                selectedCategory === category.value
                  ? "border-b border-[#542B31] pb-2 text-[#542B31]"
                  : "text-[#292820]/60 hover:text-[#542B31]"
              }`}
            >
              {category.name.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Price Filter */}
        <div className="mt-8 max-w-sm">
          <div className="mb-3 flex items-center justify-between">
            <label
              htmlFor="price-range"
              className="text-[10px] tracking-[0.15em] text-[#542B31]"
            >
              MAXIMUM PRICE
            </label>

            <span className="text-xs text-[#542B31]">
              ₹{maxPrice.toLocaleString("en-IN")}
            </span>
          </div>

          <input
            id="price-range"
            type="range"
            min="0"
            max="15000"
            step="500"
            value={maxPrice}
            onChange={(event) =>
              setMaxPrice(Number(event.target.value))
            }
            className="w-full cursor-pointer accent-[#542B31]"
          />

          <div className="mt-1 flex justify-between text-[10px] text-[#292820]/50">
            <span>₹0</span>
            <span>₹15,000</span>
          </div>
        </div>

        {/* Heading and Sorting */}
        <div className="mb-8 mt-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="font-serif text-3xl text-[#542B31]">
              {
                categories.find(
                  (item) => item.value === selectedCategory
                )?.name
              }
            </h2>

            <p className="mt-2 text-xs text-[#292820]/60">
              {sortedProducts.length} products found
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label
              htmlFor="sort-products"
              className="text-[10px] tracking-[0.15em] text-[#292820]/60"
            >
              SORT BY
            </label>

            <select
              id="sort-products"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="cursor-pointer border-b border-[#B89A65] bg-transparent py-2 text-xs text-[#542B31] outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">New Arrivals</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="name-a-z">Name: A to Z</option>
              <option value="name-z-a">Name: Z to A</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 md:gap-6">
            {sortedProducts.map((product) => {
              const wishlisted = isWishlisted(product.id);

              return (
                <article key={product.id} className="group">
                  {/* Product Image */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#E9E1D5]">
                    <Link
                      href={`/product/${product.slug}`}
                      aria-label={`View ${product.name}`}
                      className="absolute inset-0"
                    >
                      <div
                        role="img"
                        aria-label={product.name}
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{
                          backgroundImage: `url("${product.image}")`,
                        }}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    </Link>

                    {/* Stock Status */}
                    <div className="absolute left-3 top-3 z-20">
                      <StockBadge
                        stock={product.stock}
                        lowStockThreshold={product.lowStockThreshold}
                      />
                    </div>

                    {/* Wishlist */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product)}
                      aria-label={
                        wishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      aria-pressed={wishlisted}
                      className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F2E9]/95 text-xl text-[#542B31] shadow-sm transition hover:scale-110"
                    >
                      {wishlisted ? "♥" : "♡"}
                    </button>

                    {/* Shop Now Button */}
                    <div className="absolute bottom-3 right-3 z-20 md:bottom-4 md:right-4">
                      <ShopNowButton
                        href={`/product/${product.slug}`}
                        className="w-auto"
                      />
                    </div>
                  </div>

                  {/* Product Details */}
                  <Link href={`/product/${product.slug}`}>
                    <p className="mt-4 text-[9px] tracking-[0.16em] text-[#B89A65]">
                      {product.categoryName}
                    </p>

                    <h3 className="mt-2 font-serif text-xl text-[#542B31] md:text-2xl">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm text-[#292820]">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h3 className="font-serif text-3xl text-[#542B31]">
              No sarees found
            </h3>

            <p className="mt-3 text-sm text-[#292820]/60">
              Try another search or change your filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 border-b border-[#542B31] pb-2 text-xs tracking-wider text-[#542B31]"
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
        <section className="px-5 py-20 text-center text-sm text-[#542B31]">
          Loading sarees...
        </section>
      }
    >
      <ProductListingContent />
    </Suspense>
  );
}
