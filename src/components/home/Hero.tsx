
import Link from "next/link";

const desktopHeroImage =
  "https://res.cloudinary.com/dqeqsms55/image/upload/f_auto,q_auto,w_1800,c_limit/v1797677899/vasundhara_desktop_hero_siwua5.webp";

const mobileHeroImage =
  "https://res.cloudinary.com/dqeqsms55/image/upload/f_auto,q_auto,w_900,c_limit/v1797677899/varundhara_mobile_hero_sdcrss.webp";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#292820]"
    >
      {/* Responsive Hero Image */}
      <picture className="pointer-events-none absolute inset-0">
        <source
          media="(max-width: 767px)"
          srcSet={mobileHeroImage}
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={desktopHeroImage}
          alt="A mother and daughter sharing a beautiful moment in traditional Indian sarees."
          fetchPriority="high"
          decoding="async"
          sizes="100vw"
          className="hero-image absolute inset-0 h-full w-full object-cover object-center"
        />
      </picture>

      {/* Image Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171512]/80 via-[#171512]/40 to-transparent max-sm:hidden"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-gradient-to-t from-[#171512]/95 via-[#171512]/45 to-transparent max-sm:block"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1800px] items-end px-6 pb-14 pt-36 sm:px-12 sm:pb-20 sm:pt-40 lg:items-center lg:px-20 lg:py-32">
        <div className="w-full max-w-[650px] text-left">

          {/* Brand Label */}
          <p className="mb-6 text-[9px] font-medium tracking-[0.24em] text-[#E5CEAA] sm:mb-8 sm:text-[10px] sm:tracking-[0.3em]">
            VASUNDHARA — THE UNFOLDING WORLD
          </p>

          {/* Main Heading */}
          <h1
            id="hero-heading"
            className="font-serif text-[clamp(3rem,7.2vw,7.25rem)] font-normal leading-[0.96] tracking-[-0.055em] text-[#F7F2E9]"
          >
            Every thread
            <br />
            <span className="italic text-[#E5CEAA]">
              opens a new world.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-[390px] text-[12px] leading-[1.85] text-white/85 sm:mt-8 sm:text-[14px]">
            An unfolding expression of heritage, artistry and
            individuality. Discover the stories woven into every drape.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-start gap-x-7 gap-y-3 sm:mt-10">
            <Link
              href="/shop"
              className="group inline-flex min-h-[52px] shrink-0 items-center justify-center gap-6 bg-[#F7F2E9] px-6 text-[9px] font-medium tracking-[0.16em] text-[#542B31] transition-colors duration-300 hover:bg-[#E5CEAA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CEAA] sm:px-7"
            >
              EXPLORE COLLECTION
              <span
                aria-hidden="true"
                className="text-base transition-transform duration-300 group-hover:translate-x-2"
              >
                →
              </span>
            </Link>

            <Link
              href="/about"
              className="inline-flex min-h-[48px] shrink-0 items-center text-[9px] font-medium tracking-[0.16em] text-white transition-colors duration-300 hover:text-[#E5CEAA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5CEAA]"
            >
              OUR STORY
            </Link>
          </div>

          {/* Brand Tagline */}
          <div className="mt-12 border-t border-white/20 pt-6 sm:mt-16 sm:pt-7 lg:mt-20">
            <p className="text-[8px] font-medium tracking-[0.16em] text-white/70 sm:text-[9px] sm:tracking-[0.2em]">
              ROOTED IN INDIA. COMPOSED FOR THE WORLD.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
