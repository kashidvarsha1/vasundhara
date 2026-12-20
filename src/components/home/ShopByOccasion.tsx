
"use client";

import { useState } from "react";
import Link from "next/link";

const occasions = [
  {
    name: "Wedding",
    subtitle: "TIMELESS CELEBRATIONS",
    image:
      "https://rajyalakshmi.co.in/cdn/shop/files/RL3rdApr24_2599copy_530x%402x.jpg?v=1714385665",
    href: "/shop?category=banarasi",
    number: "01",
    imagePosition: "center 35%",
  },
  {
    name: "Festive",
    subtitle: "DRESS FOR THE MOMENT",
    image:
      "https://mokshaaworld.com/cdn/shop/files/I99A5094.jpg?v=1766169746&width=4154",
    href: "/shop?category=paithani",
    number: "02",
    imagePosition: "center 35%",
  },
  {
    name: "Everyday",
    subtitle: "GRACE IN EVERYDAY LIFE",
    image:
      "https://thedoriastudio.com/cdn/shop/files/RajwadaPushp.png?v=1769871137&width=1066",
    href: "/shop?category=handloom",
    number: "03",
    imagePosition: "center",
  },
];

type Occasion = (typeof occasions)[number];

function OccasionCard({ occasion }: { occasion: Occasion }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Link
      href={occasion.href}
      aria-label={`Explore ${occasion.name} sarees`}
      className="group relative block outline-none focus-visible:ring-2 focus-visible:ring-[#542B31] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F7F2E9]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E1D5]">
        {/* Image or Fallback */}
        {imageFailed ? (
          <div className="absolute inset-0 flex items-center justify-center bg-[#E9E1D5]">
            <span className="font-serif text-xl text-[#542B31]/50">
              VASUNDHARA
            </span>
          </div>
        ) : (
          <img
            src={occasion.image}
            alt=""
            aria-hidden="true"
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            style={{
              objectPosition: occasion.imagePosition,
            }}
          />
        )}

        {/* Image Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1C1513]/80 via-[#1C1513]/15 to-transparent transition-opacity duration-500 group-hover:from-[#1C1513]/85"
        />

        {/* Card Number */}
        <p className="absolute right-5 top-5 text-[9px] tracking-[0.2em] text-white/80">
          {occasion.number} / 03
        </p>

        {/* Occasion Content */}
        <div className="absolute bottom-0 left-0 w-full p-5 text-white sm:p-4 md:p-6 lg:p-8">
          <p className="mb-3 text-[8px] tracking-[0.25em] text-[#E5C99A] sm:text-[9px]">
            {occasion.subtitle}
          </p>

          <h3 className="font-serif text-[38px] leading-none sm:text-3xl md:text-4xl lg:text-5xl">
            {occasion.name}
          </h3>

          <div className="mt-5 flex items-center gap-3">
            <span className="text-[9px] tracking-[0.2em] text-white">
              EXPLORE EDIT
            </span>

            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#B89A65] transition-all duration-500 group-hover:w-14"
            />

            <span
              aria-hidden="true"
              className="text-sm transition-transform duration-500 group-hover:translate-x-1"
            >
              →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function ShopByOccasion() {
  return (
    <section className="bg-[#F7F2E9] px-4 py-14 sm:px-5 sm:py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <div className="mb-9 text-center sm:mb-12">
          <p className="mb-3 text-[9px] tracking-[0.3em] text-[#B89A65] sm:text-[10px]">
            FIND YOUR PERFECT DRAPE
          </p>

          <h2 className="font-serif text-[40px] leading-tight text-[#542B31] sm:text-5xl md:text-6xl">
            Shop by Occasion
          </h2>

          <p className="mx-auto mt-4 max-w-md text-[13px] leading-6 text-[#292820]/70 sm:text-sm sm:leading-7">
            From special celebrations to everyday moments,
            find a saree for every story.
          </p>
        </div>

        {/* Occasion Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-3 lg:gap-6">
          {occasions.map((occasion) => (
            <OccasionCard key={occasion.name} occasion={occasion} />
          ))}
        </div>
      </div>
    </section>
  );
}
