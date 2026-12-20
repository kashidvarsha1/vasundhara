
import ShareExperience from "./ShareExperience";

const testimonials = [
  {
    quote:
      "The detailing and richness of the saree made it feel truly special. A beautiful blend of tradition and elegance.",
    name: "Aarohi M.",
    occasion: "WEDDING EDIT",
  },
  {
    quote:
      "Loved the graceful look and timeless design. It feels elegant without being too heavy.",
    name: "Meera S.",
    occasion: "FESTIVE EDIT",
  },
  {
    quote:
      "The handloom-inspired look is beautiful. A perfect choice for someone who loves understated elegance.",
    name: "Ananya R.",
    occasion: "HANDLOOM EDIT",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#542B31] px-5 py-14 text-[#F7F2E9] sm:py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-9 text-center sm:mb-12">
          <p className="mb-3 text-[9px] tracking-[0.28em] text-[#B89A65] sm:text-[10px] sm:tracking-[0.3em]">
            NOTES OF APPRECIATION
          </p>

          <h2 className="font-serif text-[38px] leading-tight sm:text-5xl md:text-6xl">
            Words of Elegance
          </h2>

          <p className="mx-auto mt-3 max-w-md text-[13px] leading-6 text-[#F7F2E9]/70 sm:mt-4 sm:text-sm sm:leading-7">
            A little love for the art of timeless dressing.
          </p>

          <p className="mt-4 text-[8px] tracking-[0.16em] text-[#F7F2E9]/45 sm:text-[9px] sm:tracking-[0.18em]">
            FICTIONAL DEMO REVIEWS · PORTFOLIO PROJECT
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3 md:gap-6">
          {testimonials.map((item, index) => (
            <article
              key={item.name}
              className="group flex h-full flex-col border border-[#B89A65]/30 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#B89A65]/80 hover:bg-white/[0.03] sm:p-7 md:p-8 lg:p-9"
            >
              <p className="font-serif text-[48px] leading-[0.8] text-[#B89A65] transition-transform duration-500 group-hover:translate-y-[-2px]">
                “
              </p>

              <p className="mt-5 flex-1 font-serif text-[17px] leading-[1.8] text-[#F7F2E9]/90 sm:text-lg">
                {item.quote}
              </p>

              <div className="mt-7 border-t border-[#B89A65]/25 pt-5 sm:mt-8">
                <p className="font-serif text-xl">
                  {item.name}
                </p>

                <p className="mt-2 text-[9px] tracking-[0.2em] text-[#B89A65]">
                  {item.occasion}
                </p>
              </div>

              <p className="mt-5 text-[8px] tracking-[0.17em] text-[#F7F2E9]/35">
                DEMO TESTIMONIAL {String(index + 1).padStart(2, "0")}
              </p>
            </article>
          ))}
        </div>

        {/* Customer Review Submission */}
        <div className="mt-12 border-t border-[#B89A65]/25 pt-10 sm:mt-16 sm:pt-14">
          <ShareExperience />
        </div>

      </div>
    </section>
  );
}
