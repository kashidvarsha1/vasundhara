
"use client";

import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useInventory } from "@/context/InventoryContext";
import ShopNowButton from "@/components/ui/ShopNowButton";
import StockBadge from "@/components/ui/StockBadge";

const categoryImages: Record<string, string> = {
  banarasi:
    "https://res.cloudinary.com/dqeqsms55/image/upload/f_auto,q_auto,w_1200,c_limit/v1797683086/banrasi_bestsellers_ajvirp.jpg",

  paithani:
    "https://res.cloudinary.com/dqeqsms55/image/upload/f_auto,q_auto,w_1200,c_limit/v1797683133/paithani_bestsellers_f56ywq.jpg",

  organza:
    "https://res.cloudinary.com/dqeqsms55/image/upload/f_auto,q_auto,w_1200,c_limit/v1797683116/organza_bestsellers_cfho73.jpg",

  handloom:
    "https://res.cloudinary.com/dqeqsms55/image/upload/f_auto,q_auto,w_1200,c_limit/v1797683095/olivo_sikl_bestsellers_onnydc.jpg",
};

export default function Bestsellers() {
  const { products, isLoaded } = useInventory();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const bestsellers = products
    .filter((product) => product.stock > 0)
    .slice(0, 4);

  const gridClassName =
    bestsellers.length === 1
      ? "mx-auto grid max-w-[420px] grid-cols-1"
      : bestsellers.length === 2
        ? "grid grid-cols-2"
        : bestsellers.length === 3
          ? "grid grid-cols-2 md:grid-cols-3"
          : "grid grid-cols-2 md:grid-cols-4";

  if (!isLoaded) {
    return (
      <section className="bg-[#F7F2E9] px-5 py-10 text-center md:px-10 md:py-14">
        <p className="text-[10px] tracking-[0.3em] text-[#542B31]/60">
          CURATING OUR COLLECTION...
        </p>
      </section>
    );
  }

  return (
    <section className="bg-[#F7F2E9] px-5 pt-8 pb-12 md:px-10 md:pt-12 md:pb-16">
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:mb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.3em] text-[#B89A65]">
              CURATED FOR YOU
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#542B31] sm:text-5xl md:text-6xl">
              The VASUNDHARA Edit
            </h2>

            <p className="mt-3 max-w-md text-sm leading-7 text-[#292820]/60">
              Discover distinctive drapes chosen for their timeless
              beauty, intricate craftsmanship and enduring elegance.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex w-fit items-center gap-2 text-[10px] tracking-[0.18em] text-[#542B31] underline underline-offset-8 transition-colors hover:text-[#B89A65]"
          >
            EXPLORE ALL PIECES
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Product Grid */}
        {bestsellers.length > 0 ? (
          <div className={`${gridClassName} gap-x-3 gap-y-8 sm:gap-x-5 md:gap-6`}>
            {bestsellers.map((product) => {
              const wishlisted = isWishlisted(product.id);

              const displayImage =
                categoryImages[product.category] || product.image;

              const imagePosition =
                product.category === "paithani"
                  ? "center 15%"
                  : "center center";

              return (
                <article key={product.id} className="group min-w-0">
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
                        className="absolute inset-0 bg-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
                        style={{
                          backgroundImage: `url("${displayImage}")`,
                          backgroundPosition: imagePosition,
                        }}
                      />
                    </Link>

                    {/* Stock Status */}
                    <div className="absolute bottom-16 left-2 z-10 md:bottom-auto md:left-3 md:top-3">
                      <StockBadge
                        stock={product.stock}
                        lowStockThreshold={product.lowStockThreshold}
                      />
                    </div>

                    {/* Wishlist Button */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product)}
                      aria-label={
                        wishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Add ${product.name} to wishlist`
                      }
                      aria-pressed={wishlisted}
                      className="absolute right-2 top-2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F2E9]/95 text-xl text-[#542B31] transition-all duration-300 hover:scale-110 sm:right-3 sm:top-3"
                    >
                      {wishlisted ? "♥" : "♡"}
                    </button>

                    {/* Shop Button */}
                    <div className="absolute bottom-2 left-2 right-2 z-20 sm:bottom-4 sm:left-4 sm:right-4 md:translate-y-3 md:opacity-0 md:transition-all md:duration-500 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                      <ShopNowButton
                        href={`/product/${product.slug}`}
                        className="w-full"
                      />
                    </div>
                  </div>

                  {/* Product Information */}
                  <div className="pt-3 sm:pt-4">
                    <p className="text-[9px] tracking-[0.16em] text-[#B89A65]">
                      {product.categoryName}
                    </p>

                    <Link href={`/product/${product.slug}`}>
                      <h3 className="mt-1.5 line-clamp-2 font-serif text-lg leading-snug text-[#542B31] transition-colors hover:text-[#B89A65] sm:text-xl md:text-2xl">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="mt-2 text-sm text-[#292820]">
                      ₹{product.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-[#292820]/60">
            Our collection will be available soon.
          </p>
        )}
      </div>
    </section>
  );
}
