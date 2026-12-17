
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
    <section className="bg-[#542B31] px-5 py-16 text-[#F7F2E9] md:px-10 md:py-24">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-[10px] tracking-[0.3em] text-[#B89A65]">
            NOTES OF APPRECIATION
          </p>

          <h2 className="font-serif text-5xl md:text-6xl">
            Words of Elegance
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#F7F2E9]/70">
            A little love for the art of timeless dressing.
          </p>

          <p className="mt-4 text-[9px] tracking-[0.18em] text-[#F7F2E9]/45">
            FICTIONAL DEMO REVIEWS · PORTFOLIO PROJECT
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <article
              key={item.name}
              className="flex flex-col border border-[#B89A65]/35 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#B89A65] hover:bg-[#FFFFFF]/[0.03] md:p-9"
            >
              <p className="font-serif text-5xl leading-none text-[#B89A65]">
                “
              </p>

              <p className="mt-5 min-h-28 flex-1 text-sm leading-8 text-[#F7F2E9]/85">
                {item.quote}
              </p>

              <div className="mt-8 border-t border-[#B89A65]/30 pt-5">
                <p className="font-serif text-xl">
                  {item.name}
                </p>

                <p className="mt-2 text-[9px] tracking-[0.2em] text-[#B89A65]">
                  {item.occasion}
                </p>
              </div>

              <p className="mt-5 text-[9px] tracking-widest text-[#F7F2E9]/40">
                DEMO TESTIMONIAL {index + 1}
              </p>
            </article>
          ))}
        </div>

        {/* Customer Review Submission */}
        <ShareExperience />

      </div>
    </section>
  );
}
