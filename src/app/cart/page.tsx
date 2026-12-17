
"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ShopNowButton from "@/components/ui/ShopNowButton";
import StockBadge from "@/components/ui/StockBadge";
import { useCart } from "@/context/CartContext";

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
        <div className="flex min-h-[50vh] items-center justify-center">
          <p className="text-xs tracking-widest text-[#542B31]">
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

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 md:px-10 md:py-20">
        <div className="mb-9 text-center sm:mb-12">
          <p className="mb-3 text-[9px] tracking-[0.3em] text-[#B89A65] sm:mb-4 sm:text-[10px]">
            YOUR SELECTION
          </p>

          <h1 className="font-serif text-4xl text-[#542B31] sm:text-5xl md:text-6xl">
            Shopping Bag
          </h1>

          <p className="mt-3 text-xs text-[#292820]/60 sm:mt-4 sm:text-sm">
            {cartCount} {cartCount === 1 ? "item" : "items"} in your bag
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="py-12 text-center sm:py-16">
            <p className="font-serif text-2xl text-[#542B31] sm:text-3xl">
              Your bag is waiting to be filled.
            </p>

            <p className="mt-4 text-xs leading-6 text-[#292820]/60 sm:text-sm">
              Discover sarees that celebrate timeless elegance.
            </p>

            <div className="mt-7 flex justify-center sm:mt-8">
              <ShopNowButton
                href="/shop"
                label="EXPLORE COLLECTION"
              />
            </div>
          </div>
        ) : (
          <div className="grid gap-9 lg:grid-cols-[1fr_350px] lg:gap-12">
            <div className="min-w-0">
              <div className="mb-2 hidden grid-cols-[2fr_1fr_1fr] border-b border-[#B89A65]/40 pb-4 text-[10px] tracking-[0.2em] text-[#292820]/60 md:grid">
                <span>PRODUCT</span>
                <span>QUANTITY</span>
                <span>PRICE</span>
              </div>

              <div className="divide-y divide-[#B89A65]/30">
                {cartItems.map((item) => {
                  const isOutOfStock = item.product.stock <= 0;
                  const isMaxQuantity =
                    item.quantity >= item.product.stock;

                  return (
                    <div
                      key={item.product.id}
                      className="grid gap-4 py-6 sm:gap-5 sm:py-7 md:grid-cols-[2fr_1fr_1fr] md:items-center"
                    >
                      {/* Product Information */}
                      <div className="flex min-w-0 gap-3 sm:gap-5">
                        <div className="relative h-32 w-24 shrink-0 overflow-hidden bg-[#E9E1D5] sm:h-36 sm:w-28">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            unoptimized
                            sizes="112px"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex min-w-0 flex-col justify-center">
                          <p className="text-[8px] tracking-[0.15em] text-[#B89A65] sm:text-[9px] sm:tracking-[0.2em]">
                            {item.product.categoryName}
                          </p>

                          <h2 className="mt-2 break-words font-serif text-base leading-snug text-[#542B31] sm:text-xl">
                            {item.product.name}
                          </h2>

                          <p className="mt-2 text-xs text-[#292820] sm:text-sm">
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
                            <p className="mt-2 text-[10px] text-[#542B31]">
                              This product is unavailable. Please remove it.
                            </p>
                          )}

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.product.id)}
                            className="mt-3 w-fit text-[9px] tracking-widest text-[#542B31] underline underline-offset-4 sm:mt-4 sm:text-[10px]"
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-4">
                        <span className="text-[9px] tracking-widest text-[#292820]/60 md:hidden">
                          QUANTITY
                        </span>

                        <div className="flex items-center border border-[#B89A65]/50">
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
                            className="px-3 py-2 text-lg disabled:opacity-30"
                          >
                            −
                          </button>

                          <span className="min-w-8 text-center text-sm">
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
                            className="px-3 py-2 text-lg disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="text-xs text-[#292820] sm:text-sm">
                        <span className="text-[9px] text-[#292820]/60 md:hidden">
                          ITEM TOTAL:{" "}
                        </span>
                        ₹
                        {(item.product.price * item.quantity).toLocaleString(
                          "en-IN"
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Summary */}
            <aside className="h-fit border border-[#B89A65]/40 bg-white/40 p-5 sm:p-7 lg:sticky lg:top-8">
              <h2 className="font-serif text-2xl text-[#542B31]">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between gap-3 text-xs text-[#292820]/70 sm:mt-7 sm:text-sm">
                <span>Subtotal</span>
                <span className="shrink-0">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="mt-4 flex justify-between gap-3 text-xs text-[#292820]/70 sm:mt-5 sm:text-sm">
                <span>Shipping</span>
                <span className="text-right text-[10px] sm:text-xs">
                  Calculated at checkout
                </span>
              </div>

              <div className="my-5 border-t border-[#B89A65]/40 sm:my-6" />

              <div className="flex justify-between gap-3 text-sm font-medium text-[#542B31] sm:text-base">
                <span>Estimated Total</span>
                <span className="shrink-0">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>

              {hasStockIssue && (
                <p className="mt-5 text-xs leading-6 text-[#542B31]">
                  Please review the unavailable products in your bag before
                  proceeding.
                </p>
              )}

              <button
                type="button"
                onClick={handleCheckout}
                disabled={hasStockIssue}
                className="mt-7 w-full bg-[#542B31] px-4 py-4 text-[10px] tracking-[0.2em] text-white transition hover:bg-[#3D1E23] disabled:cursor-not-allowed disabled:bg-[#292820]/40 sm:mt-8 sm:py-5 sm:text-xs"
              >
                PROCEED TO CHECKOUT →
              </button>

              <div className="mt-5 flex justify-center">
                <ShopNowButton
                  href="/shop"
                  label="CONTINUE SHOPPING"
                  className="w-full"
                />
              </div>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
