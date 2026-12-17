
import Link from "next/link";
import ShopNowButton from "@/components/ui/ShopNowButton";

const occasions = [
  {
    name: "Wedding",
    subtitle: "TIMELESS CELEBRATIONS",
    image:
      "https://rajyalakshmi.co.in/cdn/shop/files/RL3rdApr24_2599copy_530x%402x.jpg?v=1714385665",
    href: "/shop?category=banarasi",
  },
  {
    name: "Festive",
    subtitle: "DRESS FOR THE MOMENT",
    image:
      "https://mokshaaworld.com/cdn/shop/files/I99A5094.jpg?v=1766169746&width=4154",
    href: "/shop?category=paithani",
  },
  {
    name: "Everyday",
    subtitle: "GRACE IN EVERYDAY LIFE",
    image:
      "https://thedoriastudio.com/cdn/shop/files/RajwadaPushp.png?v=1769871137&width=1066",
    href: "/shop?category=handloom",
  },
];

export default function ShopByOccasion() {
  return (
    <section className="bg-[#F7F2E9] px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-[10px] tracking-[0.3em] text-[#B89A65]">
            FIND YOUR PERFECT DRAPE
          </p>

          <h2 className="font-serif text-5xl text-[#542B31] md:text-6xl">
            Shop by Occasion
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#292820]/70">
            From special celebrations to everyday moments,
            find a saree for every story.
          </p>
        </div>

        {/* Occasion Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 md:gap-6">
          {occasions.map((occasion) => (
            <div
              key={occasion.name}
              className="group relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E1D5]">

                {/* Occasion Image */}
                <Link
                  href={occasion.href}
                  aria-label={`Explore ${occasion.name} sarees`}
                  className="absolute inset-0 z-0"
                >
                  <div
                    role="img"
                    aria-label={`${occasion.name} saree collection`}
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url("${occasion.image}")`,
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                </Link>

                {/* Occasion Content */}
                <div className="pointer-events-none absolute bottom-0 left-0 z-10 w-full p-6 text-white md:p-8">
                  <p className="mb-2 text-[9px] tracking-[0.25em] text-white/80">
                    {occasion.subtitle}
                  </p>

                  <h3 className="font-serif text-4xl md:text-5xl">
                    {occasion.name}
                  </h3>

                  <p className="mt-3 text-[10px] tracking-[0.2em]">
                    EXPLORE EDIT
                  </p>
                </div>

                {/* Shop Now Button - Bottom Right */}
                <div className="absolute bottom-3 right-3 z-20 md:bottom-5 md:right-5">
                  <ShopNowButton
                    href={occasion.href}
                    className="w-auto"
                  />
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
