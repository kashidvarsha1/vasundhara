
"use client";

import Link from "next/link";
import Image from "next/image";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShopNowButton from "@/components/ui/ShopNowButton";
import StockBadge from "@/components/ui/StockBadge";

import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useInventory } from "@/context/InventoryContext";

export default function WishlistPage() {
  const {
    wishlistItems,
    wishlistCount,
    isLoaded: wishlistLoaded,
    toggleWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  const {
    products,
    isLoaded: inventoryLoaded,
  } = useInventory();

  // Get the latest product details from shared inventory.
  const latestWishlistItems = wishlistItems
    .map((wishlistProduct) =>
      products.find(
        (product) => product.id === wishlistProduct.id
      )
    )
    .filter((product) => product !== undefined);

  const isLoaded = wishlistLoaded && inventoryLoaded;

  return (
    <main className="min-h-screen bg-[#F7F2E9]">
      <Header />

      {/* Wishlist Section */}
      <section className="mx-auto max-w-[1440px] px-5 pb-24 pt-16 md:px-10 md:pt-20">

        {/* Page Heading */}
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-5 text-[10px] font-medium tracking-[0.3em] text-[#B89A65]">
            YOUR FAVOURITES
          </p>

          <h1 className="font-serif text-5xl leading-tight text-[#542B31] md:text-6xl">
            My Wishlist
          </h1>

          <div className="mx-auto mt-6 h-px w-14 bg-[#B89A65]" />

          <p className="mt-5 text-xs tracking-[0.08em] text-[#292820]/60">
            {isLoaded
              ? `${latestWishlistItems.length} saved ${
                  latestWishlistItems.length === 1
                    ? "item"
                    : "items"
                }`
              : "Loading your saved items..."}
          </p>
        </div>

        {/* Loading State */}
        {!isLoaded ? (
          <div className="py-20 text-center">
            <p className="font-serif text-xl text-[#542B31]">
              Preparing your favourites...
            </p>

            <p className="mt-3 text-[10px] tracking-[0.2em] text-[#B89A65]">
              PLEASE WAIT
            </p>
          </div>
        ) : latestWishlistItems.length === 0 ? (
          /* Empty Wishlist */
          <div className="mx-auto max-w-xl border border-[#B89A65]/30 bg-[#E9E1D5]/30 px-6 py-16 text-center md:py-20">
            <p className="mb-5 text-[10px] tracking-[0.25em] text-[#B89A65]">
              A LITTLE SPACE FOR SOMETHING BEAUTIFUL
            </p>

            <h2 className="font-serif text-3xl text-[#542B31] md:text-4xl">
              No favourites yet.
            </h2>

            <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-[#292820]/60">
              Save the sarees you love and find them here
              whenever you are ready.
            </p>

            <Link
              href="/shop"
              className="mt-9 inline-flex items-center justify-center border border-[#542B31] bg-[#542B31] px-8 py-4 text-[10px] font-medium tracking-[0.2em] text-[#F7F2E9] transition-colors duration-300 hover:bg-transparent hover:text-[#542B31]"
            >
              EXPLORE COLLECTION
            </Link>
          </div>
        ) : (
          /* Wishlist Product Grid */
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 md:gap-y-14 lg:grid-cols-4">
            {latestWishlistItems.map((product) => (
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

                  {/* Remove from Wishlist - Top Right */}
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute right-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F2E9]/95 text-lg text-[#542B31] shadow-sm transition-all duration-300 hover:scale-110 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65] md:right-3 md:top-3 md:h-10 md:w-10 md:text-xl"
                  >
                    <span aria-hidden="true">♥</span>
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

                  <p className="text-[9px] font-medium tracking-[0.18em] text-[#B89A65]">
                    {product.categoryName}
                  </p>

                  <Link
                    href={`/product/${product.slug}`}
                    className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
                  >
                    <h2 className="mt-2 line-clamp-2 min-h-[2.8em] font-serif text-base leading-snug text-[#542B31] transition-colors duration-300 group-hover:text-[#B89A65] md:text-xl">
                      {product.name}
                    </h2>
                  </Link>

                  <p className="mt-2 text-sm text-[#292820]">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>

                  {/* Add to Bag */}
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    disabled={product.stock <= 0}
                    className="mt-4 w-full border border-[#542B31] px-2 py-3 text-[9px] font-medium tracking-[0.13em] text-[#542B31] transition-colors duration-300 hover:bg-[#542B31] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65] disabled:cursor-not-allowed disabled:border-[#292820]/30 disabled:bg-[#292820]/10 disabled:text-[#292820]/50 disabled:hover:bg-[#292820]/10 disabled:hover:text-[#292820]/50 md:text-[10px] md:tracking-[0.17em]"
                  >
                    {product.stock <= 0
                      ? "OUT OF STOCK"
                      : "ADD TO BAG"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
