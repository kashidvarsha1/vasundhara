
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
      products.find((product) => product.id === wishlistProduct.id)
    )
    .filter((product) => product !== undefined);

  const isLoaded = wishlistLoaded && inventoryLoaded;

  return (
    <main className="min-h-screen bg-[#F7F2E9]">
      <Header />

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <div className="mb-12 text-center">
          <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
            YOUR FAVOURITES
          </p>

          <h1 className="font-serif text-5xl text-[#542B31] md:text-6xl">
            My Wishlist
          </h1>

          <p className="mt-4 text-sm text-[#292820]/60">
            {isLoaded
              ? `${latestWishlistItems.length} saved ${
                  latestWishlistItems.length === 1 ? "item" : "items"
                }`
              : "Loading your saved items..."}
          </p>
        </div>

        {!isLoaded ? (
          <p className="py-16 text-center text-xs tracking-widest">
            LOADING YOUR WISHLIST...
          </p>
        ) : latestWishlistItems.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-serif text-3xl text-[#542B31]">
              No favourites yet.
            </p>

            <p className="mt-4 text-sm text-[#292820]/60">
              Save the sarees you love and find them here.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-block bg-[#542B31] px-10 py-4 text-xs tracking-[0.2em] text-white"
            >
              EXPLORE COLLECTION
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {latestWishlistItems.map((product) => (
              <article key={product.id} className="group">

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
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </Link>

                  {/* Stock Status */}
                  <div className="absolute left-3 top-3 z-10">
                    <StockBadge
                      stock={product.stock}
                      lowStockThreshold={product.lowStockThreshold}
                    />
                  </div>

                  {/* Remove from Wishlist */}
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F2E9] text-lg text-[#542B31]"
                  >
                    ♥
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
                <div className="pt-4">
                  <p className="text-[9px] tracking-[0.2em] text-[#B89A65]">
                    {product.categoryName}
                  </p>

                  <Link href={`/product/${product.slug}`}>
                    <h2 className="mt-2 font-serif text-lg text-[#542B31]">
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
                    className="mt-4 w-full border border-[#542B31] py-3 text-[9px] tracking-[0.15em] text-[#542B31] transition hover:bg-[#542B31] hover:text-white disabled:cursor-not-allowed disabled:border-[#292820]/30 disabled:bg-[#292820]/10 disabled:text-[#292820]/50 disabled:hover:bg-[#292820]/10 disabled:hover:text-[#292820]/50"
                  >
                    {product.stock <= 0 ? "OUT OF STOCK" : "ADD TO BAG"}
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
