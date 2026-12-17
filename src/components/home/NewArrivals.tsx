
"use client";

import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useInventory } from "@/context/InventoryContext";
import ShopNowButton from "@/components/ui/ShopNowButton";
import StockBadge from "@/components/ui/StockBadge";

export default function NewArrivals() {
  const { products, isLoaded } = useInventory();
  const { toggleWishlist, isWishlisted } = useWishlist();

  // Demo logic: higher ID represents newer inventory.
  // Actual arrival dates can be added with backend integration.
  const newArrivals = [...products]
    .filter((product) => product.stock > 0)
    .sort((a, b) => b.id - a.id)
    .slice(0, 4);

  const gridClassName =
    newArrivals.length === 1
      ? "mx-auto grid max-w-[420px] grid-cols-1"
      : newArrivals.length === 2
        ? "grid grid-cols-2"
        : newArrivals.length === 3
          ? "grid grid-cols-2 md:grid-cols-3"
          : "grid grid-cols-2 md:grid-cols-4";

  if (!isLoaded) {
    return (
      <section className="bg-[#F7F2E9] px-5 py-16 text-center md:px-10">
        <p className="text-sm text-[#542B31]">
          Loading new arrivals...
        </p>
      </section>
    );
  }

  return (
    <section className="bg-[#F7F2E9] px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1440px]">

        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.3em] text-[#B89A65]">
              JUST ARRIVED
            </p>

            <h2 className="font-serif text-5xl text-[#542B31] md:text-6xl">
              New Arrivals
            </h2>

            <p className="mt-3 text-sm text-[#292820]/70">
              Fresh expressions of timeless Indian elegance.
            </p>
          </div>

          <Link
            href="/shop?sort=newest"
            className="text-xs tracking-[0.15em] text-[#542B31] underline underline-offset-8 transition-colors hover:text-[#B89A65]"
          >
            VIEW ALL NEW ARRIVALS →
          </Link>
        </div>

        {/* Product Grid */}
        {newArrivals.length > 0 ? (
          <div className={`${gridClassName} gap-x-4 gap-y-10 md:gap-6`}>
            {newArrivals.map((product) => {
              const wishlisted = isWishlisted(product.id);

              return (
                <div key={product.id} className="group">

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

                    {/* Demo New Badge */}
                    <span className="pointer-events-none absolute left-3 top-3 z-10 bg-[#F7F2E9] px-3 py-2 text-[9px] tracking-widest text-[#542B31]">
                      DEMO NEW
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
                      className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F2E9] text-xl text-[#542B31] transition-transform hover:scale-110"
                    >
                      {wishlisted ? "♥" : "♡"}
                    </button>

                    {/* Stock Badge */}
                    <div className="absolute bottom-3 left-3 z-10">
                      <StockBadge
                        stock={product.stock}
                        lowStockThreshold={product.lowStockThreshold}
                      />
                    </div>

                    {/* Shop Now Button */}
                    <div className="absolute bottom-3 right-3 z-20 md:bottom-4 md:right-4">
                      <ShopNowButton
                        href={`/product/${product.slug}`}
                        className="w-auto"
                      />
                    </div>

                  </div>

                  {/* Product Details */}
                  <p className="mt-4 text-[9px] tracking-[0.16em] text-[#B89A65]">
                    {product.categoryName}
                  </p>

                  <Link
                    href={`/product/${product.slug}`}
                    className="inline-block"
                  >
                    <h3 className="mt-2 font-serif text-xl text-[#542B31] transition-colors hover:text-[#B89A65] md:text-2xl">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="mt-2 text-sm text-[#292820]">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                </div>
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
