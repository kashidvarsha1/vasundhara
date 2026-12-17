
import Link from "next/link";


const heroImage =
  "https://neelamhouseofsarees.com/assets/hero-saree-BkuT_GN1.jpg";

const fabricImage =
  "https://shivangikasliwal.com/cdn/shop/files/05-02-2024Shivangikasliwal3806_600x.jpg?v=1707466505";
export default function Hero() {
  return (
    <section className="bg-ivory px-5 py-10 md:px-10 md:py-16">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-2">

        {/* Hero Content */}
        <div className="max-w-xl">
          <p className="mb-6 text-xs tracking-[0.28em] text-gold">
            THE NEW EXPRESSION OF INDIAN HERITAGE
          </p>

          <h1 className="font-serif text-6xl leading-[1.05] text-wine sm:text-7xl lg:text-8xl">
            Tradition,
            <br />
            Reimagined.
          </h1>

          <p className="mt-7 max-w-md text-sm leading-7 text-charcoal/75">
            Discover timeless sarees that celebrate the beauty
            of Indian craftsmanship and contemporary elegance.
          </p>

          <Link
            href="/shop"
            className="mt-9 inline-flex items-center gap-5 bg-wine px-8 py-4 text-xs tracking-[0.16em] text-ivory transition-colors hover:bg-charcoal"
          >
            EXPLORE COLLECTION
            <span aria-hidden="true">→</span>
          </Link>

          <p className="mt-10 text-[10px] tracking-[0.2em] text-charcoal/50">
            CRAFTED WITH HERITAGE · WORN WITH GRACE
          </p>
        </div>

        {/* Main Hero Image */}
        <div
          role="img"
          aria-label="Model wearing a maroon Banarasi saree"
          className="relative min-h-[420px] overflow-visible bg-sand sm:min-h-[560px]"
          style={{
            backgroundImage: `url("${heroImage}")`,
            backgroundPosition: "center 35%",
            backgroundSize: "cover",
          }}
        >
          {/* Image Caption */}
          <div className="absolute bottom-5 left-5 z-10 bg-ivory/90 px-5 py-4">
            <p className="font-serif text-xl text-wine">
              The Art of Draping
            </p>
            <p className="mt-1 text-[9px] tracking-[0.18em] text-charcoal">
              TIMELESS INDIAN ELEGANCE
            </p>
          </div>

          {/* Textile Detail Card */}
          <div className="absolute -right-3 -top-5 z-20 hidden w-40 bg-ivory p-2 shadow-xl sm:block">
            <div
              role="img"
              aria-label="Traditional saree fabric close-up"
              className="h-36 w-full bg-cover bg-center"
              style={{
                backgroundImage: `url("${fabricImage}")`,
              }}
            />

            <p className="pt-3 font-serif text-lg text-wine">
              Woven in Tradition
            </p>

            <p className="pb-2 text-[9px] tracking-widest text-charcoal">
              THE BEAUTY OF SILK
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
