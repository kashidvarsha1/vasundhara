
"use client";

import Link from "next/link";
import ShopNowButton from "@/components/ui/ShopNowButton";
import { useInventory } from "@/context/InventoryContext";

const collections = [
  {
    name: "Banarasi",
    category: "banarasi",
    subtitle: "The Royal Heritage",
    image:
      "https://banarasisanskriti.com/assets/images/hero-banner.jpg",
    href: "/shop?category=banarasi",
  },
  {
    name: "Paithani",
    category: "paithani",
    subtitle: "A Maharashtrian Legacy",
    image:
      "https://eliteweaves.co/cdn/shop/files/MOKSHA_CREAM_5.jpg?v=1770642150&width=1080",
    href: "/shop?category=paithani",
  },
  {
    name: "Organza",
    category: "organza",
    subtitle: "Grace in Every Layer",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85",
    href: "/shop?category=organza",
  },
  {
    name: "Handloom",
    category: "handloom",
    subtitle: "Woven by Tradition",
    image:
      "https://thedoriastudio.com/cdn/shop/files/RajwadaPushp.png?v=1769871137&width=1066",
    href: "/shop?category=handloom",
  },
];

export default function Collections() {
  const { products, isLoaded } = useInventory();

  const availableCollections = collections.filter((collection) =>
    products.some(
      (product) => product.category === collection.category
    )
  );

  if (!isLoaded) {
    return (
      <section className="bg-ivory px-5 py-12 md:px-10 md:py-16">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-center text-xs tracking-widest text-charcoal/60">
            LOADING COLLECTIONS...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-ivory px-5 py-12 md:px-10 md:py-16">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.3em] text-gold">
              DISCOVER OUR WORLD
            </p>

            <h2 className="font-serif text-5xl text-wine md:text-6xl">
              Shop by Collection
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-charcoal/70">
            Explore timeless drapes, where traditional craftsmanship
            meets contemporary elegance.
          </p>
        </div>

        {availableCollections.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {availableCollections.map((collection) => (
              <div
                key={collection.category}
                className="group relative aspect-[3/4] overflow-hidden bg-sand"
              >
                <Link
                  href={collection.href}
                  className="absolute inset-0"
                  aria-label={`Explore ${collection.name} collection`}
                >
                  <div
                    role="img"
                    aria-label={`${collection.name} saree collection`}
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url("${collection.image}")`,
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                </Link>

                <div className="pointer-events-none absolute bottom-0 left-0 z-10 w-full p-6 text-ivory">
                  <p className="mb-2 text-[9px] tracking-[0.25em] text-white/80">
                    {collection.subtitle}
                  </p>

                  <h3 className="font-serif text-3xl">
                    {collection.name}
                  </h3>

                  <div className="pointer-events-auto mt-5">
                    <ShopNowButton href={collection.href} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-charcoal/60">
            Collections will be available soon.
          </p>
        )}
      </div>
    </section>
  );
}
