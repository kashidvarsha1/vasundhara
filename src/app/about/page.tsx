
"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import ShopNowButton from "@/components/ui/ShopNowButton";

const philosophy = [
  {
    number: "01",
    title: "Honouring Heritage",
    description:
      "Inspired by India's diverse textile traditions, cultural stories and timeless draping styles.",
  },
  {
    number: "02",
    title: "Timeless Design",
    description:
      "Bringing together classic Indian aesthetics and contemporary design sensibilities.",
  },
  {
    number: "03",
    title: "Everyday Elegance",
    description:
      "Celebrating sarees as versatile expressions of personal style, for everyday moments and special occasions.",
  },
];

function BrandStoryImage() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative min-h-[380px] overflow-hidden bg-[#D8CFC1] sm:min-h-[480px] md:min-h-[650px]">
      {!imageFailed ? (
        <Image
          src="https://naarangicrafts.store/cdn/shop/files/naarangi_hero_saree.jpg?v=1775494305&width=3840"
          alt="Traditional Indian saree displayed in an elegant setting"
          fill
          unoptimized
          priority
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, 50vw"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[#E9E1D5]"
        >
          <span className="font-serif text-3xl tracking-[0.2em] text-[#542B31]/60">
            VASUNDHARA
          </span>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#292820]/15 to-transparent" />
    </div>
  );
}

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#F7F2E9] text-[#292820]">
      <Header />

      {/* Hero */}
      <section className="relative px-5 py-24 text-center sm:py-28 md:px-10 md:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B89A65]/15 md:h-96 md:w-96"
        />

        <div className="relative mx-auto max-w-5xl">
          <p className="mb-6 text-[9px] tracking-[0.35em] text-[#B89A65] sm:text-[10px]">
            THE STORY OF VASUNDHARA
          </p>

          <h1 className="font-serif text-4xl leading-[1.2] text-[#542B31] sm:text-5xl md:text-7xl lg:text-[82px]">
            Rooted in Heritage,
            <br />
            <span className="italic">Woven for Today.</span>
          </h1>

          <div className="mx-auto mt-8 h-px w-14 bg-[#B89A65]" />

          <p className="mx-auto mt-7 max-w-2xl text-xs leading-7 text-[#292820]/65 sm:text-sm sm:leading-8">
            We celebrate the timeless beauty of Indian sarees through a
            thoughtful blend of traditional textile inspiration and
            contemporary elegance.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="grid bg-[#E9E1D5] md:grid-cols-2">
        {/* Image */}
        <BrandStoryImage />

        {/* Story */}
        <div className="flex flex-col justify-center px-7 py-16 sm:px-12 sm:py-20 md:px-14 lg:px-20 xl:px-24">
          <p className="mb-5 text-[9px] tracking-[0.3em] text-[#9A7948] sm:text-[10px]">
            OUR STORY
          </p>

          <h2 className="font-serif text-4xl leading-[1.2] text-[#542B31] sm:text-5xl">
            More Than a Saree.
            <br />
            <span className="italic">A Living Tradition.</span>
          </h2>

          <div className="mt-7 h-px w-12 bg-[#B89A65]" />

          <div className="mt-7 space-y-5 text-xs leading-7 text-[#292820]/70 sm:text-sm sm:leading-8">
            <p>
              A saree is more than six yards of fabric. It carries stories,
              memories, artistry and generations of Indian heritage.
            </p>

            <p>
              VASUNDHARA is a fictional fashion brand concept created
              from an appreciation for India's timeless textile
              traditions. It brings together the richness of traditional
              Indian drapes and the simplicity of modern styling.
            </p>

            <p>
              From the intricate beauty of Banarasi to the graceful charm
              of Paithani, the concept celebrates the individuality and
              diversity of Indian sarees.
            </p>
          </div>

          <div className="mt-9">
            <ShopNowButton
              href="/shop"
              label="EXPLORE OUR COLLECTION"
            />
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-5 py-20 sm:py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="mb-5 text-[9px] tracking-[0.3em] text-[#B89A65] sm:text-[10px]">
              WHAT WE BELIEVE IN
            </p>

            <h2 className="font-serif text-4xl text-[#542B31] sm:text-5xl md:text-6xl">
              Our Philosophy
            </h2>

            <div className="mx-auto mt-6 h-px w-12 bg-[#B89A65]" />

            <p className="mx-auto mt-6 max-w-xl text-xs leading-7 text-[#292820]/65 sm:text-sm sm:leading-8">
              Thoughtful design, timeless beauty and an appreciation
              for the artistry and stories behind Indian textiles.
            </p>
          </div>

          <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
            {philosophy.map((item) => (
              <article
                key={item.number}
                className="group border-t border-[#B89A65]/50 pt-7 transition-colors duration-300 hover:border-[#542B31]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-[#B89A65]">
                    {item.number}
                  </span>

                  <span className="h-px w-8 bg-[#B89A65]/50 transition-all duration-300 group-hover:w-14 group-hover:bg-[#542B31]" />
                </div>

                <h3 className="mt-7 font-serif text-2xl text-[#542B31] sm:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-sm text-xs leading-7 text-[#292820]/65 sm:text-sm sm:leading-8">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="relative overflow-hidden bg-[#542B31] px-5 py-20 text-center text-[#F7F2E9] sm:py-24 md:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full border border-white/10 md:h-96 md:w-96"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full border border-[#B89A65]/20"
        />

        <div className="relative mx-auto max-w-3xl">
          <p className="mb-5 text-[9px] tracking-[0.35em] text-[#B89A65] sm:text-[10px]">
            VASUNDHARA
          </p>

          <h2 className="font-serif text-4xl leading-[1.2] sm:text-5xl md:text-7xl">
            Elegance Woven
            <br />
            <span className="italic text-[#D8C39B]">in Every Thread.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-md text-xs leading-7 text-white/60 sm:text-sm">
            Explore a world inspired by the beauty and artistry of
            Indian textiles.
          </p>

          <div className="mt-9 flex justify-center">
            <ShopNowButton
              href="/shop"
              label="DISCOVER THE COLLECTION"
              className="border border-[#B89A65]"
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
