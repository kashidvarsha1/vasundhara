
"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useInventory } from "@/context/InventoryContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import StockBadge from "@/components/ui/StockBadge";
import ShopNowButton from "@/components/ui/ShopNowButton";

export default function ProductDetail() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();

  const { products, isLoaded } = useInventory();
  const product = products.find((item) => item.slug === params.slug);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    setQuantity(1);
    setAdded(false);
  }, [params.slug]);

  useEffect(() => {
    if (!product) return;

    const availableStock = product.stock > 0 ? product.stock : 1;

    setQuantity((currentQuantity) =>
      Math.min(Math.max(1, currentQuantity), availableStock)
    );
  }, [product?.id, product?.stock]);

  // Automatically clear the success message after two seconds.
  useEffect(() => {
    if (!added) return;

    const timer = setTimeout(() => {
      setAdded(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [added]);

  if (!isLoaded) {
    return (
      <div
        className="flex min-h-[70vh] items-center justify-center text-sm text-[#542B31]"
        role="status"
      >
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
        <h1 className="font-serif text-4xl text-[#542B31]">
          Product Not Found
        </h1>

        <p className="mt-3 text-sm text-[#292820]/60">
          This product may have been removed from our collection.
        </p>

        <Link
          href="/shop"
          className="mt-5 text-sm text-[#542B31] underline underline-offset-4 transition hover:text-[#B89A65]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const isOutOfStock = product.stock <= 0;
  const isMaxQuantity = quantity >= product.stock;

  // Keep more space above the model for these two product images.
  const imagePosition =
    product.slug === "earth-and-elegance" ||
    product.slug === "royal-banarasi-silk"
      ? "object-[center_15%]"
      : "object-center";

  const handleAddToBag = () => {
    if (isOutOfStock || quantity > product.stock) return;

    addToCart(product, quantity);
    setAdded(true);
  };

  const handleShopNow = () => {
    if (isOutOfStock || quantity > product.stock) return;

    addToCart(product, quantity);
    router.push("/cart");
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-16">
      <Link
        href="/shop"
        className="mb-8 inline-block text-xs tracking-widest text-[#292820]/60 transition hover:text-[#542B31]"
      >
        ← BACK TO SHOP
      </Link>

      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        {/* Product Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-[#E9E1D5]">
          <Image
            src={product.image}
            alt={`${product.name} saree`}
            fill
            priority
            unoptimized
            sizes="(max-width: 768px) 100vw, 50vw"
            className={`object-cover ${imagePosition}`}
          />

          <div className="absolute left-4 top-4 z-10">
            <StockBadge
              stock={product.stock}
              lowStockThreshold={product.lowStockThreshold}
            />
          </div>
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <p className="text-[10px] tracking-[0.3em] text-[#B89A65]">
            {product.categoryName}
          </p>

          <h1 className="mt-4 font-serif text-4xl leading-tight text-[#542B31] md:text-5xl">
            {product.name}
          </h1>

          <p className="mt-5 text-2xl text-[#292820]">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          {/* Stock Availability */}
          <div className="mt-4" role="status" aria-live="polite">
            {isOutOfStock ? (
              <p className="text-sm font-medium text-[#542B31]">
                Currently unavailable. This product is out of stock.
              </p>
            ) : product.stock === 1 ? (
              <p className="text-sm font-medium text-[#542B31]">
                Hurry! Only 1 piece left.
              </p>
            ) : product.stock <= product.lowStockThreshold ? (
              <p className="text-sm font-medium text-[#542B31]">
                Only {product.stock} pieces left in stock.
              </p>
            ) : (
              <p className="text-sm text-green-800">
                In Stock – Ready to add to your bag.
              </p>
            )}
          </div>

          <p className="mt-7 text-sm leading-8 text-[#292820]/70">
            {product.description}
          </p>

          {/* Product Details */}
          <div className="my-8 border-y border-[#B89A65]/30 py-6">
            <p className="text-xs tracking-widest text-[#542B31]">
              FABRIC
            </p>

            <p className="mt-2 text-sm text-[#292820]/70">
              {product.fabric}
            </p>

            <p className="mt-5 text-xs tracking-widest text-[#542B31]">
              CARE INSTRUCTIONS
            </p>

            <p className="mt-2 text-sm text-[#292820]/70">
              {product.care}
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-5">
            <span className="text-xs tracking-widest text-[#542B31]">
              QUANTITY
            </span>

            <div
              className="flex items-center border border-[#B89A65]/50"
              aria-label="Product quantity selector"
            >
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.max(1, q - 1))
                }
                disabled={isOutOfStock || quantity <= 1}
                aria-label="Decrease quantity"
                className="px-4 py-3 transition hover:bg-[#E9E1D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#542B31] disabled:cursor-not-allowed disabled:opacity-40"
              >
                −
              </button>

              <span
                className="min-w-8 text-center text-sm tabular-nums"
                aria-live="polite"
                aria-atomic="true"
              >
                {quantity}
              </span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((q) =>
                    Math.min(product.stock, q + 1)
                  )
                }
                disabled={isOutOfStock || isMaxQuantity}
                aria-label="Increase quantity"
                className="px-4 py-3 transition hover:bg-[#E9E1D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#542B31] disabled:cursor-not-allowed disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Bag */}
          <button
            type="button"
            onClick={handleAddToBag}
            disabled={isOutOfStock}
            aria-live="polite"
            className="mt-8 w-full bg-[#542B31] px-8 py-5 text-xs tracking-[0.2em] text-white transition hover:bg-[#3D1E23] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65] disabled:cursor-not-allowed disabled:bg-[#292820]/40 disabled:hover:bg-[#292820]/40"
          >
            {isOutOfStock
              ? "OUT OF STOCK"
              : added
                ? "ADDED TO BAG ✓"
                : "ADD TO BAG"}
          </button>

          {/* Shop Now */}
          <ShopNowButton
            href="/cart"
            label="SHOP NOW"
            onClick={handleShopNow}
            disabled={isOutOfStock}
            className="mt-3 w-full py-5"
          />

          {/* Wishlist */}
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-pressed={wishlisted}
            className="mt-4 flex w-full items-center justify-center gap-3 border border-[#B89A65]/60 px-8 py-4 text-xs tracking-[0.15em] text-[#542B31] transition hover:bg-[#E9E1D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#542B31]"
          >
            <span className="text-xl" aria-hidden="true">
              {wishlisted ? "♥" : "♡"}
            </span>

            {wishlisted
              ? "SAVED TO WISHLIST"
              : "ADD TO WISHLIST"}
          </button>

          <p className="mt-5 text-center text-[10px] tracking-widest text-[#292820]/50">
            A VASUNDHARA PORTFOLIO DEMO PRODUCT
          </p>
        </div>
      </div>
    </div>
  );
}
