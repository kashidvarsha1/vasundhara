
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShopNowButton from "@/components/ui/ShopNowButton";
import { useInventory } from "@/context/InventoryContext";

const popularSearches = [
  "Banarasi",
  "Paithani",
  "Organza",
  "Silk",
  "Handloom",
];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const { products, isLoaded } = useInventory();

  const filteredProducts = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) return [];

    return products.filter((product) =>
      [
        product.name,
        product.categoryName,
        product.description,
        product.fabric,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm)
    );
  }, [query, products]);

  return (
    <main className="min-h-screen bg-[#F7F2E9] text-[#292820]">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-12 pt-24 text-center md:px-10 md:pb-16 md:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-8 h-64 w-64 -translate-x-1/2 rounded-full border border-[#B89A65]/10 md:h-80 md:w-80"
        />

        <div className="relative">
          <p className="mb-6 text-[10px] font-medium tracking-[0.35em] text-[#B89A65]">
            THE ART OF DISCOVERY
          </p>

          <h1 className="font-serif text-5xl leading-tight text-[#542B31] md:text-7xl">
            Find Your
            <span className="mt-2 block italic">Perfect Drape</span>
          </h1>

          <div className="mx-auto mt-8 h-px w-12 bg-[#B89A65]" />

          <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[#292820]/65 md:text-base">
            Explore a world of timeless weaves, beautiful
            textures and stories woven into every thread.
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="mx-auto max-w-5xl px-5 pb-24 md:px-10">
        <div className="mx-auto max-w-3xl">
          <label
            htmlFor="collection-search"
            className="mb-4 block text-[10px] font-medium tracking-[0.2em] text-[#542B31]"
          >
            WHAT ARE YOU LOOKING FOR?
          </label>

          <div className="flex items-center gap-4 border-b border-[#B89A65] pb-4 transition-colors duration-300 focus-within:border-[#542B31]">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6 shrink-0 text-[#542B31]"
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
              id="collection-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sarees, collections, fabrics..."
              className="w-full bg-transparent py-2 text-sm text-[#542B31] outline-none placeholder:text-[#292820]/40 md:text-base"
              autoComplete="off"
            />

            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="shrink-0 text-[10px] font-medium tracking-[0.15em] text-[#542B31] transition-colors hover:text-[#B89A65] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
              >
                CLEAR
              </button>
            )}
          </div>

          {/* Popular Searches */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-[9px] tracking-[0.15em] text-[#292820]/45">
              EXPLORE:
            </span>

            {popularSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="border border-[#B89A65]/35 px-3 py-2 text-[10px] tracking-wide text-[#542B31] transition-all duration-300 hover:border-[#542B31] hover:bg-[#542B31] hover:text-[#F7F2E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65]"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Search Results */}
        <div className="mt-16">
          {!isLoaded ? (
            <div className="py-20 text-center">
              <p className="font-serif text-2xl text-[#542B31]">
                Discovering the collection...
              </p>
            </div>
          ) : !query.trim() ? (
            <div className="border-y border-[#B89A65]/30 py-14 text-center">
              <p className="font-serif text-2xl text-[#542B31] md:text-3xl">
                A world waiting to be discovered.
              </p>

              <p className="mt-4 text-xs leading-7 text-[#292820]/50">
                Begin with a collection or fabric that speaks to you.
              </p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#B89A65]/30 pb-5">
                <div>
                  <p className="mb-2 text-[10px] tracking-[0.2em] text-[#B89A65]">
                    SEARCH RESULTS
                  </p>

                  <h2 className="font-serif text-2xl text-[#542B31] md:text-3xl">
                    Discover Your Selection
                  </h2>
                </div>

                <p className="text-[10px] tracking-[0.12em] text-[#292820]/55">
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1
                    ? "PRODUCT"
                    : "PRODUCTS"}{" "}
                  FOUND
                </p>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
                {filteredProducts.map((product) => (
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

                        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                      </Link>

                      <div className="absolute bottom-3 right-3 z-20 md:bottom-4 md:right-4">
                        <ShopNowButton
                          href={`/product/${product.slug}`}
                          className="w-auto"
                        />
                      </div>
                    </div>

                    {/* Product Details */}
                    <Link
                      href={`/product/${product.slug}`}
                      className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
                    >
                      <p className="mt-4 text-[9px] font-medium tracking-[0.18em] text-[#B89A65]">
                        {product.categoryName}
                      </p>

                      <h3 className="mt-2 line-clamp-2 font-serif text-base leading-snug text-[#542B31] transition-colors group-hover:text-[#B89A65] md:text-lg">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-sm text-[#292820]/75">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>
                    </Link>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="border-y border-[#B89A65]/30 px-5 py-16 text-center">
              <p className="mb-5 font-serif text-3xl text-[#542B31]">
                No sarees found
              </p>

              <p className="mx-auto max-w-sm text-sm leading-7 text-[#292820]/55">
                We couldn't find a match for "{query}".
                Try another name, collection or fabric.
              </p>

              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-8 border border-[#542B31] px-8 py-3 text-[10px] font-medium tracking-[0.2em] text-[#542B31] transition-colors duration-300 hover:bg-[#542B31] hover:text-[#F7F2E9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
              >
                CLEAR SEARCH
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
