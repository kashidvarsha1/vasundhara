
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const returnSteps = [
  {
    number: "01",
    title: "REQUEST AN EXCHANGE",
    description:
      "Contact our support team with your order details and the reason for your exchange request.",
  },
  {
    number: "02",
    title: "PRODUCT REVIEW",
    description:
      "The product condition and request details would be reviewed before an exchange is approved.",
  },
  {
    number: "03",
    title: "EXCHANGE PROCESS",
    description:
      "Once approved, the exchange process and next steps would be communicated to the customer.",
  },
];

export default function ReturnsPage() {
  return (
    <main className="min-h-screen bg-[#F7F2E9]">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-16 pt-24 text-center md:px-10 md:pb-24 md:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-8 h-64 w-64 -translate-x-1/2 rounded-full border border-[#B89A65]/10 md:h-80 md:w-80"
        />

        <div className="relative">
          <p className="mb-6 text-[10px] font-medium tracking-[0.35em] text-[#B89A65]">
            THE VASUNDHARA PROMISE
          </p>

          <h1 className="font-serif text-5xl leading-[1.15] text-[#542B31] md:text-7xl">
            Returns &
            <span className="mt-2 block italic">Exchanges</span>
          </h1>

          <div className="mx-auto mt-8 h-px w-12 bg-[#B89A65]" />

          <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[#292820]/65 md:text-base">
            Every piece tells a story. A thoughtful
            customer experience should be part of it.
            Discover our proposed exchange process.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-4xl px-5 pb-24 md:px-10">
        {/* Portfolio Notice */}
        <div className="relative overflow-hidden border border-[#B89A65]/35 bg-[#E9E1D5]/70 px-6 py-8 md:px-10 md:py-9">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-0 w-[3px] bg-[#B89A65]"
          />

          <p className="text-[10px] font-semibold tracking-[0.25em] text-[#B89A65]">
            IMPORTANT NOTICE
          </p>

          <h2 className="mt-4 font-serif text-3xl leading-snug text-[#542B31] md:text-4xl">
            A thoughtful shopping experience
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-8 text-[#292820]/70">
            VASUNDHARA is a fictional portfolio project.
            No actual purchases, returns, refunds or exchanges
            can be requested through this website. The process
            below illustrates how a real store might handle
            exchange requests.
          </p>
        </div>

        {/* Exchange Process */}
        <div className="mb-8 mt-16">
          <p className="mb-3 text-[10px] tracking-[0.25em] text-[#B89A65]">
            THE PROCESS
          </p>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-3xl text-[#542B31] md:text-4xl">
              How It Would Work
            </h2>

            <span className="text-[10px] tracking-[0.15em] text-[#292820]/45">
              03 SIMPLE STEPS
            </span>
          </div>
        </div>

        <div className="border-y border-[#B89A65]/40">
          {returnSteps.map((step, index) => (
            <article
              key={step.number}
              className="group grid gap-5 border-b border-[#B89A65]/30 py-9 last:border-b-0 md:grid-cols-[180px_1fr] md:gap-10 md:py-11"
            >
              <div className="flex items-start gap-4">
                <span className="font-serif text-3xl text-[#B89A65]/80 transition-colors duration-300 group-hover:text-[#542B31]">
                  {step.number}
                </span>

                <div className="pt-2">
                  <span className="text-[9px] tracking-[0.15em] text-[#292820]/40">
                    STEP {index + 1}
                  </span>

                  <h3 className="mt-2 text-[10px] font-medium leading-5 tracking-[0.16em] text-[#542B31]">
                    {step.title}
                  </h3>
                </div>
              </div>

              <p className="max-w-2xl text-sm leading-8 text-[#292820]/70 md:pt-3">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="relative mt-20 overflow-hidden bg-[#542B31] px-6 py-14 text-center md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-[#B89A65]/20"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full border border-[#B89A65]/20"
          />

          <div className="relative">
            <p className="mb-5 text-[10px] tracking-[0.3em] text-[#B89A65]">
              WE ARE HERE TO HELP
            </p>

            <h2 className="font-serif text-3xl text-[#F7F2E9] md:text-4xl">
              Have Questions?
            </h2>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#F7F2E9]/65">
              Every detail matters. Explore our contact page
              to see how customer assistance is designed.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-4 border-b border-[#B89A65] pb-3 text-[10px] font-medium tracking-[0.25em] text-[#F7F2E9] transition-colors duration-300 hover:text-[#B89A65] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
            >
              CONTACT US
              <span aria-hidden="true" className="text-base">
                →
              </span>
            </Link>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-lg text-center text-[10px] leading-6 tracking-wide text-[#292820]/45">
          This is an illustrative exchange workflow for a
          fictional portfolio demonstration, not an active
          commercial return or refund policy.
        </p>
      </section>

      <Footer />
    </main>
  );
}
