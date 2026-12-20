
"use client";

import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useInventory } from "@/context/InventoryContext";
import ShopNowButton from "@/components/ui/ShopNowButton";
import StockBadge from "@/components/ui/StockBadge";

const skeletonCards = [1, 2, 3, 4];

export default function NewArrivals() {
  const { products, isLoaded } = useInventory();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const newArrivals = [...products]
    .sort((a, b) => b.id.localeCompare(a.id))
    .slice(0, 4);

  if (!isLoaded) {
    return (
      <section
        className="bg-[#F7F2E9] px-5 py-12 md:px-10 md:py-16"
        aria-label="Loading new arrivals"
        aria-busy="true"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-8 flex flex-col gap-4 md:mb-10">
            <div className="h-3 w-24 animate-pulse bg-[#E9E1D5]" />
            <div className="h-10 w-56 animate-pulse bg-[#E9E1D5] md:h-14 md:w-72" />
            <div className="h-4 w-64 max-w-full animate-pulse bg-[#E9E1D5]" />
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-4 md:gap-6">
            {skeletonCards.map((card) => (
              <div key={card} className="min-w-0">
                <div className="aspect-[3/4] animate-pulse bg-[#E9E1D5]" />
                <div className="mt-4 h-3 w-20 animate-pulse bg-[#E9E1D5]" />
                <div className="mt-3 h-6 w-3/4 animate-pulse bg-[#E9E1D5]" />
                <div className="mt-3 h-4 w-16 animate-pulse bg-[#E9E1D5]" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F7F2E9] px-5 py-12 md:px-10 md:py-16">
      <div className="mx-auto max-w-[1440px]">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.3em] text-[#B89A65]">
              JUST ARRIVED
            </p>

            <h2 className="font-serif text-4xl text-[#542B31] md:text-6xl">
              New Arrivals
            </h2>

            <p className="mt-3 text-sm text-[#292820]/70">
              Fresh expressions of timeless Indian elegance.
            </p>
          </div>

          <Link
            href="/shop?sort=newest"
            className="text-xs tracking-[0.15em] text-[#542B31] underline underline-offset-8 transition-colors hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#542B31]"
          >
            VIEW ALL NEW ARRIVALS →
          </Link>
        </div>

        {/* Product Grid */}
        {newArrivals.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-4 md:gap-6">
            {newArrivals.map((product) => {
              const wishlisted = isWishlisted(product.id);

              return (
                <article key={product.id} className="group min-w-0">
                  {/* Product Image */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#E9E1D5]">
                    <Link
                      href={`/product/${product.slug}`}
                      aria-label={`View ${product.name}`}
                      className="absolute inset-0"
                    >
                      {product.image ? (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                          style={{
                            backgroundImage: `url("${product.image}")`,
                          }}
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-serif text-lg text-[#542B31]/50">
                            VASUNDHARA
                          </span>
                        </div>
                      )}

                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
                      />
                    </Link>

                    {/* New Badge */}
                    <span className="pointer-events-none absolute left-2 top-2 z-10 bg-[#F7F2E9] px-2 py-1.5 text-[8px] tracking-widest text-[#542B31] md:left-3 md:top-3 md:px-3 md:py-2 md:text-[9px]">
                      NEW
                    </span>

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
                      className="absolute right-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F2E9] text-lg text-[#542B31] transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#542B31] md:right-3 md:top-3 md:h-9 md:w-9 md:text-xl"
                    >
                      <span aria-hidden="true">
                        {wishlisted ? "♥" : "♡"}
                      </span>
                    </button>

                    {/* Mobile Controls */}
                    <div className="absolute inset-x-2 bottom-2 z-20 flex items-center justify-between gap-2 md:hidden">
                      <div className="min-w-0 max-w-[55%]">
                        <StockBadge
                          stock={product.stock}
                          lowStockThreshold={product.lowStockThreshold}
                        />
                      </div>

                      {product.stock > 0 && (
                        <Link
                          href={`/product/${product.slug}`}
                          className="inline-flex shrink-0 items-center justify-center whitespace-nowrap bg-[#542B31] px-3 py-2 text-[9px] font-medium tracking-[0.08em] text-white transition-colors hover:bg-[#3D1E23] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          SHOP NOW
                        </Link>
                      )}
                    </div>

                    {/* Desktop Stock Badge */}
                    <div className="absolute bottom-3 left-3 z-10 hidden md:block">
                      <StockBadge
                        stock={product.stock}
                        lowStockThreshold={product.lowStockThreshold}
                      />
                    </div>

                    {/* Desktop Shop Now */}
                    {product.stock > 0 && (
                      <div className="absolute bottom-4 right-4 z-20 hidden md:block">
                        <ShopNowButton
                          href={`/product/${product.slug}`}
                          className="w-auto"
                        />
                      </div>
                    )}
                  </div>

                  {/* Product Details */}
                  <p className="mt-3 text-[8px] tracking-[0.12em] text-[#B89A65] md:mt-4 md:text-[9px] md:tracking-[0.16em]">
                    {product.categoryName}
                  </p>

                  <Link
                    href={`/product/${product.slug}`}
                    className="inline-block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#542B31]"
                  >
                    <h3 className="mt-2 font-serif text-base leading-snug text-[#542B31] transition-colors hover:text-[#B89A65] sm:text-lg md:text-2xl">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="mt-2 text-xs text-[#292820] md:text-sm">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-[#292820]/60">
            New arrivals will appear here soon.
          </p>
        )}
      </div>
    </section>
  );
}
