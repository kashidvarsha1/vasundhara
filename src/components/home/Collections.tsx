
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
      "https://res.cloudinary.com/dqeqsms55/image/upload/f_auto,q_auto,w_1200,c_limit/v1797682140/banarasi_itc9fx.jpg",
    position: "center",
    href: "/shop?category=banarasi",
  },
  {
    name: "Paithani",
    category: "paithani",
    subtitle: "A Maharashtrian Legacy",
    image:
      "https://res.cloudinary.com/dqeqsms55/image/upload/f_auto,q_auto,w_1200,c_limit/v1797682137/paithani_htdfvx.jpg",
    position: "center",
    href: "/shop?category=paithani",
  },
  {
    name: "Organza",
    category: "organza",
    subtitle: "Grace in Every Layer",
    image:
      "https://res.cloudinary.com/dqeqsms55/image/upload/f_auto,q_auto,w_1200,c_limit/v1797682156/organza_ihfbvd.jpg",
    position: "center",
    href: "/shop?category=organza",
  },
  {
    name: "Handloom",
    category: "handloom",
    subtitle: "Woven by Tradition",
    image:
      "https://res.cloudinary.com/dqeqsms55/image/upload/f_auto,q_auto,w_1200,c_limit/v1797682135/handloom_y0w7hn.jpg",
    position: "center",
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
      <section className="bg-ivory px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-center text-[10px] tracking-[0.3em] text-charcoal/50">
            DISCOVERING OUR COLLECTIONS...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="collections"
      className="bg-ivory px-5 py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Introduction */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[10px] tracking-[0.3em] text-gold">
              DISCOVER OUR WORLD
            </p>

            <h2 className="font-serif text-4xl leading-tight text-wine sm:text-5xl md:text-6xl">
              A World of
              <br className="sm:hidden" /> Woven Stories.
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm leading-7 text-charcoal/70 md:text-base">
              Every weave carries a story. Explore collections shaped
              by India's rich textile heritage and the artistry of
              generations.
            </p>
          </div>
        </div>

        {/* Collection Cards */}
        {availableCollections.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {availableCollections.map((collection, index) => (
              <article
                key={collection.category}
                className="group relative isolate aspect-[3/4] overflow-hidden bg-sand"
              >
                {/* Collection Image */}
                <Link
                  href={collection.href}
                  className="absolute inset-0"
                  aria-label={`Explore ${collection.name} collection`}
                >
                  <div
                    role="img"
                    aria-label={`${collection.name} saree collection`}
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
                    style={{
                      backgroundImage: `url("${collection.image}")`,
                      backgroundPosition: collection.position,
                    }}
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17130f]/80 via-[#17130f]/15 to-transparent transition-opacity duration-500 group-hover:from-[#17130f]/90" />

                  {/* Collection Number */}
                  <span className="absolute right-5 top-5 text-[10px] tracking-[0.2em] text-white/80">
                    0{index + 1}
                  </span>
                </Link>

                {/* Collection Details */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-6 text-ivory md:p-7">
                  <p className="mb-3 text-[9px] tracking-[0.25em] text-white/75 transition-transform duration-500 group-hover:-translate-y-1">
                    {collection.subtitle.toUpperCase()}
                  </p>

                  <h3 className="font-serif text-3xl leading-tight md:text-4xl">
                    {collection.name}
                  </h3>

                  <div className="pointer-events-auto mt-5">
                    <ShopNowButton href={collection.href} />
                  </div>
                </div>
              </article>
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
