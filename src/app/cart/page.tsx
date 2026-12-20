
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShopNowButton from "@/components/ui/ShopNowButton";
import StockBadge from "@/components/ui/StockBadge";
import { useCart } from "@/context/CartContext";

function CartProductImage({
  src,
  alt,
  href,
}: {
  src: string;
  alt: string;
  href: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Link
      href={href}
      aria-label={`View ${alt}`}
      className="relative h-32 w-24 shrink-0 overflow-hidden bg-[#E9E1D5] sm:h-40 sm:w-32"
    >
      {!imageFailed ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="(max-width: 640px) 96px, 128px"
          className="object-cover transition duration-700 hover:scale-105"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[#E9E1D5] px-2"
        >
          <span className="text-center font-serif text-xs tracking-widest text-[#542B31]/60">
            VASUNDHARA
          </span>
        </div>
      )}
    </Link>
  );
}

export default function CartPage() {
  const router = useRouter();

  const {
    cartItems,
    cartCount,
    subtotal,
    isLoaded,
    removeFromCart,
    updateQuantity,
  } = useCart();

  const hasStockIssue = cartItems.some(
    (item) =>
      item.product.stock <= 0 ||
      item.quantity > item.product.stock
  );

  const handleCheckout = () => {
    if (cartItems.length === 0 || hasStockIssue) return;
    router.push("/checkout");
  };

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-[#F7F2E9]">
        <Header />

        <div
          className="flex min-h-[50vh] items-center justify-center"
          role="status"
          aria-live="polite"
        >
          <p className="text-[10px] tracking-[0.25em] text-[#542B31]">
            LOADING YOUR BAG...
          </p>
        </div>

        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F2E9]">
      <Header />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        {/* Page Heading */}
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-[9px] tracking-[0.3em] text-[#B89A65] sm:text-[10px]">
            YOUR SELECTION
          </p>

          <h1 className="font-serif text-4xl text-[#542B31] sm:text-5xl md:text-6xl">
            Shopping Bag
          </h1>

          <p className="mt-3 text-xs text-[#292820]/60 sm:text-sm">
            {cartCount} {cartCount === 1 ? "piece" : "pieces"} selected
          </p>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart */
          <div className="mx-auto max-w-xl border-y border-[#B89A65]/40 py-14 text-center sm:py-20">
            <p className="mb-4 text-[9px] tracking-[0.25em] text-[#B89A65]">
              A WORLD OF ELEGANCE AWAITS
            </p>

            <h2 className="font-serif text-2xl leading-snug text-[#542B31] sm:text-3xl">
              Your bag is waiting to be filled.
            </h2>

            <p className="mx-auto mt-4 max-w-sm text-xs leading-6 text-[#292820]/60 sm:text-sm">
              Discover timeless sarees, thoughtfully chosen to become part
              of your story.
            </p>

            <div className="mt-8 flex justify-center">
              <ShopNowButton
                href="/shop"
                label="EXPLORE COLLECTION"
              />
            </div>
          </div>
        ) : (
          <div className="grid items-start gap-9 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-12">
            {/* Cart Items */}
            <div className="min-w-0">
              <div className="mb-3 hidden grid-cols-[minmax(0,2fr)_130px_110px] border-b border-[#B89A65]/40 pb-4 text-[9px] tracking-[0.2em] text-[#292820]/55 md:grid">
                <span>PRODUCT DETAILS</span>
                <span>QUANTITY</span>
                <span className="text-right">TOTAL</span>
              </div>

              <div className="divide-y divide-[#B89A65]/30">
                {cartItems.map((item) => {
                  const isOutOfStock = item.product.stock <= 0;
                  const isMaxQuantity =
                    item.quantity >= item.product.stock;

                  return (
                    <article
                      key={item.product.id}
                      className="grid gap-5 py-6 sm:py-7 md:grid-cols-[minmax(0,2fr)_130px_110px] md:items-center md:gap-4"
                    >
                      {/* Product */}
                      <div className="flex min-w-0 gap-4 sm:gap-5">
                        <CartProductImage
                          src={item.product.image}
                          alt={item.product.name}
                          href={`/product/${item.product.slug}`}
                        />

                        <div className="flex min-w-0 flex-col justify-center">
                          <p className="text-[8px] tracking-[0.18em] text-[#B89A65] sm:text-[9px] sm:tracking-[0.22em]">
                            {item.product.categoryName}
                          </p>

                          <Link
                            href={`/product/${item.product.slug}`}
                            className="mt-2 w-fit"
                          >
                            <h2 className="font-serif text-base leading-snug text-[#542B31] transition hover:text-[#B89A65] sm:text-xl">
                              {item.product.name}
                            </h2>
                          </Link>

                          <p className="mt-2 text-xs text-[#292820]/75 sm:text-sm">
                            ₹{item.product.price.toLocaleString("en-IN")}
                          </p>

                          <div className="mt-3">
                            <StockBadge
                              stock={item.product.stock}
                              lowStockThreshold={
                                item.product.lowStockThreshold
                              }
                            />
                          </div>

                          {isOutOfStock && (
                            <p className="mt-2 max-w-xs text-[10px] leading-5 text-[#542B31]">
                              Currently unavailable. Remove this item to
                              continue.
                            </p>
                          )}

                          {!isOutOfStock &&
                            item.quantity > item.product.stock && (
                              <p className="mt-2 text-[10px] leading-5 text-[#542B31]">
                                Only {item.product.stock} available.
                                Please adjust the quantity.
                              </p>
                            )}

                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.product.id)
                            }
                            className="mt-3 w-fit text-[9px] tracking-[0.16em] text-[#542B31]/70 underline underline-offset-4 transition hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65] sm:mt-4 sm:text-[10px]"
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>

                      {/* Quantity */}
                      <div className="flex items-center justify-between md:justify-start">
                        <span className="text-[9px] tracking-[0.16em] text-[#292820]/55 md:hidden">
                          QUANTITY
                        </span>

                        <div
                          className="inline-flex h-10 items-center border border-[#B89A65]/50 bg-white/30"
                          aria-label={`Quantity controls for ${item.product.name}`}
                        >
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.product.name}`}
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            disabled={item.quantity <= 1}
                            className="flex h-full w-9 items-center justify-center text-lg text-[#542B31] transition hover:bg-[#E9E1D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B89A65] disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            −
                          </button>

                          <span
                            className="min-w-7 text-center text-xs tabular-nums text-[#292820]"
                            aria-live="polite"
                          >
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.product.name}`}
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                            }
                            disabled={isOutOfStock || isMaxQuantity}
                            className="flex h-full w-9 items-center justify-center text-lg text-[#542B31] transition hover:bg-[#E9E1D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B89A65] disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="flex items-center justify-between md:justify-end">
                        <span className="text-[9px] tracking-[0.16em] text-[#292820]/55 md:hidden">
                          ITEM TOTAL
                        </span>

                        <p className="text-sm font-medium tabular-nums text-[#542B31] sm:text-base">
                          ₹
                          {(
                            item.product.price * item.quantity
                          ).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Continue Shopping */}
              <div className="mt-6 hidden md:block">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 text-[9px] tracking-[0.18em] text-[#542B31] transition hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
                >
                  <span>←</span>
                  CONTINUE EXPLORING
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="h-fit border border-[#B89A65]/40 bg-white/45 p-5 sm:p-7 lg:sticky lg:top-8">
              <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
                YOUR ORDER
              </p>

              <h2 className="mt-2 font-serif text-2xl text-[#542B31]">
                Order Summary
              </h2>

              <div className="mt-7 space-y-5">
                <div className="flex justify-between gap-3 text-xs text-[#292820]/70 sm:text-sm">
                  <span>Pieces ({cartCount})</span>
                  <span className="shrink-0">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex justify-between gap-3 text-xs text-[#292820]/70 sm:text-sm">
                  <span>Shipping</span>
                  <span className="text-right text-[10px] sm:text-xs">
                    Calculated at checkout
                  </span>
                </div>
              </div>

              <div className="my-6 border-t border-[#B89A65]/40" />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-[#542B31]">
                    Estimated Total
                  </p>
                  <p className="mt-1 text-[10px] text-[#292820]/50">
                    Inclusive of listed product prices
                  </p>
                </div>

                <p className="shrink-0 text-base font-medium tabular-nums text-[#542B31] sm:text-lg">
                  ₹{subtotal.toLocaleString("en-IN")}
                </p>
              </div>

              {hasStockIssue && (
                <div
                  role="alert"
                  className="mt-5 border border-[#542B31]/20 bg-[#542B31]/5 p-3"
                >
                  <p className="text-[10px] leading-5 text-[#542B31]">
                    Please review the unavailable or excess-quantity items
                    in your bag before proceeding.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={handleCheckout}
                disabled={hasStockIssue || cartItems.length === 0}
                className="mt-7 w-full bg-[#542B31] px-4 py-4 text-[9px] tracking-[0.2em] text-white transition duration-300 hover:bg-[#3D1E23] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65] disabled:cursor-not-allowed disabled:bg-[#292820]/40 sm:py-[18px] sm:text-[10px]"
              >
                PROCEED TO CHECKOUT <span className="ml-1">→</span>
              </button>

              <p className="mt-4 text-center text-[9px] leading-5 text-[#292820]/50">
                Your selections are waiting for you.
              </p>

              <div className="mt-5 border-t border-[#B89A65]/30 pt-5 md:hidden">
                <Link
                  href="/shop"
                  className="block text-center text-[9px] tracking-[0.16em] text-[#542B31] transition hover:text-[#B89A65]"
                >
                  ← CONTINUE SHOPPING
                </Link>
              </div>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
