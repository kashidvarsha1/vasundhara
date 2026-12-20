
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const shippingDetails = [
  {
    title: "ORDER PROCESSING",
    description:
      "Orders are prepared carefully before dispatch. Processing timelines shown here are illustrative for this portfolio project.",
  },
  {
    title: "DELIVERY TIMELINE",
    description:
      "For this demo store, the estimated delivery window is 5–7 business days after dispatch. Actual delivery times may vary by location.",
  },
  {
    title: "SHIPPING CHARGES",
    description:
      "Complimentary shipping is displayed for orders above ₹2,999. Shipping charges for other orders are sample information.",
  },
  {
    title: "ORDER TRACKING",
    description:
      "Order tracking is not connected to a live courier service in this demonstration website.",
  },
];

export default function ShippingPage() {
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
            THE VASUNDHARA EXPERIENCE
          </p>

          <h1 className="font-serif text-5xl leading-[1.15] text-[#542B31] md:text-7xl">
            Shipping
            <span className="mt-2 block italic">Information</span>
          </h1>

          <div className="mx-auto mt-8 h-px w-12 bg-[#B89A65]" />

          <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[#292820]/65 md:text-base">
            Every drape deserves thoughtful care.
            Discover how your order would make its
            way from our world to yours.
          </p>
        </div>
      </section>

      {/* Shipping Content */}
      <section className="mx-auto max-w-4xl px-5 pb-24 md:px-10">
        {/* Complimentary Shipping Highlight */}
        <div className="relative mb-12 overflow-hidden bg-[#542B31] px-6 py-9 text-center md:px-10 md:py-11">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border border-[#B89A65]/20"
          />

          <div className="relative">
            <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
              A LITTLE EXTRA CARE
            </p>

            <p className="font-serif text-4xl text-[#F7F2E9] md:text-5xl">
              ₹2,999+
            </p>

            <p className="mt-3 text-[10px] tracking-[0.2em] text-[#F7F2E9]/75">
              COMPLIMENTARY SHIPPING
            </p>

            <p className="mx-auto mt-4 max-w-sm text-xs leading-6 text-[#F7F2E9]/55">
              Illustrative shipping offer for the
              VASUNDHARA portfolio demonstration.
            </p>
          </div>
        </div>

        {/* Section Heading */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.25em] text-[#B89A65]">
              DELIVERY DETAILS
            </p>

            <h2 className="font-serif text-3xl text-[#542B31] md:text-4xl">
              The Journey of Your Order
            </h2>
          </div>

          <span className="text-[10px] tracking-[0.15em] text-[#292820]/45">
            04 DETAILS
          </span>
        </div>

        {/* Shipping Details */}
        <div className="border-y border-[#B89A65]/40">
          {shippingDetails.map((item, index) => (
            <article
              key={item.title}
              className="group grid gap-4 border-b border-[#B89A65]/30 py-9 last:border-b-0 md:grid-cols-[220px_1fr] md:gap-10 md:py-10"
            >
              <div className="flex items-start gap-4">
                <span className="font-serif text-3xl text-[#B89A65]/80 transition-colors duration-300 group-hover:text-[#542B31]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="pt-2 text-[10px] font-medium leading-5 tracking-[0.18em] text-[#542B31]">
                  {item.title}
                </h3>
              </div>

              <p className="max-w-2xl text-sm leading-8 text-[#292820]/70 md:pt-2">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="relative mt-16 overflow-hidden border border-[#B89A65]/30 bg-[#E9E1D5] px-6 py-12 text-center md:px-10 md:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full border border-[#B89A65]/20"
          />

          <div className="relative">
            <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
              WE ARE HERE TO HELP
            </p>

            <h2 className="font-serif text-3xl text-[#542B31] md:text-4xl">
              Need Assistance?
            </h2>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#292820]/65">
              Have a question about shipping or delivery?
              Explore our contact page for assistance.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-4 border-b border-[#542B31] pb-3 text-[10px] font-medium tracking-[0.25em] text-[#542B31] transition-colors duration-300 hover:text-[#B89A65] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
            >
              CONTACT US
              <span aria-hidden="true" className="text-base">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mx-auto mt-8 max-w-lg text-center text-[10px] leading-6 tracking-wide text-[#292820]/45">
          Portfolio demonstration only. Shipping details
          are sample content and do not represent an active
          delivery service or actual shipping offer.
        </p>
      </section>

      <Footer />
    </main>
  );
}
