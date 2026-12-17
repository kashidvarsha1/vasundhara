
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShopNowButton from "@/components/ui/ShopNowButton";
import { useInventory } from "@/context/InventoryContext";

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

      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-10 md:py-24">
        <div className="text-center">
          <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
            FIND YOUR PERFECT DRAPE
          </p>

          <h1 className="font-serif text-5xl text-[#542B31] md:text-7xl">
            Search Collection
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#292820]/60">
            Discover sarees that celebrate timeless Indian elegance.
          </p>
        </div>

        {/* Search Input */}
        <div className="mx-auto mt-14 flex max-w-3xl items-center border-b border-[#B89A65] pb-4">
          <span className="mr-4 text-2xl text-[#542B31]">⌕</span>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sarees, collections, fabrics..."
            className="w-full bg-transparent text-sm text-[#542B31] outline-none placeholder:text-[#292820]/40 md:text-base"
            autoComplete="off"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="ml-3 text-xs tracking-widest text-[#542B31] hover:text-[#B89A65]"
            >
              CLEAR
            </button>
          )}
        </div>

        {/* Search Results */}
        <div className="mt-12">
          {!isLoaded ? (
            <div className="py-16 text-center">
              <p className="text-sm text-[#542B31]">
                Loading collection...
              </p>
            </div>
          ) : !query.trim() ? (
            <div className="py-12 text-center">
              <p className="font-serif text-2xl text-[#542B31]">
                What are you looking for?
              </p>

              <p className="mt-3 text-xs text-[#292820]/50">
                Try Banarasi, Paithani, Organza or Silk.
              </p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <>
              <p className="mb-7 text-xs tracking-widest text-[#542B31]">
                {filteredProducts.length} PRODUCTS FOUND
              </p>

              <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group"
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
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                      </Link>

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
                      <p className="mt-4 text-[9px] tracking-[0.18em] text-[#B89A65]">
                        {product.categoryName}
                      </p>

                      <h2 className="mt-2 font-serif text-lg text-[#542B31]">
                        {product.name}
                      </h2>

                      <p className="mt-2 text-sm text-[#292820]/75">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>
                    </Link>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="py-16 text-center">
              <p className="font-serif text-3xl text-[#542B31]">
                No sarees found
              </p>

              <p className="mt-4 text-sm text-[#292820]/55">
                Try another name, collection or fabric.
              </p>

              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-7 border border-[#542B31] px-8 py-3 text-[10px] tracking-widest text-[#542B31] transition-colors hover:bg-[#542B31] hover:text-[#F7F2E9]"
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
