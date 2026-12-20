
import Link from "next/link";

const storyImage =
  "https://res.cloudinary.com/dqeqsms55/image/upload/f_auto,q_auto,w_1200,c_limit/v1797684141/brand_story_oeq9zn.jpg";

export default function BrandStory() {
  return (
    <section className="bg-[#E9E1D5] px-5 py-12 md:px-10 md:py-20">
      <div className="mx-auto grid max-w-[1440px] items-center gap-9 md:grid-cols-2 md:gap-16">

        {/* Textile Image */}
        <div className="relative">
          <div
            role="img"
            aria-label="Indian textile craftsmanship and traditional saree artistry"
            className="aspect-[4/5] w-full bg-cover bg-center"
            style={{
              backgroundImage: `url("${storyImage}")`,
            }}
          />

          {/* Image Caption */}
          <div className="absolute bottom-5 left-5 bg-[#F7F2E9]/95 px-5 py-4">
            <p className="font-serif text-xl text-[#542B31]">
              Rooted in Tradition.
            </p>

            <p className="mt-1 text-[9px] tracking-[0.18em] text-[#292820]">
              INSPIRED BY INDIAN HERITAGE
            </p>
          </div>
        </div>

        {/* Story Content */}
        <div className="max-w-xl md:py-8">
          <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
            THE ART BEHIND EVERY DRAPE
          </p>

          <h2 className="font-serif text-4xl leading-[1.15] text-[#542B31] sm:text-5xl md:text-6xl">
            Rooted in Heritage.
            <br />
            Made for Today.
          </h2>

          <p className="mt-6 text-sm leading-7 text-[#292820]/75 md:mt-7 md:leading-8">
            Indian sarees carry stories of culture, artistry and
            timeless elegance. Every weave, pattern and detail
            reflects a beautiful connection to our heritage.
          </p>

          <p className="mt-4 text-sm leading-7 text-[#292820]/75 md:leading-8">
            VASUNDHARA celebrates this enduring beauty through
            thoughtfully curated saree collections that bring
            traditional aesthetics into contemporary wardrobes.
          </p>

          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-5 border-b border-[#542B31] pb-3 text-xs tracking-[0.16em] text-[#542B31] transition-colors duration-300 hover:text-[#B89A65] md:mt-9"
          >
            DISCOVER OUR STORY
            <span aria-hidden="true">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
