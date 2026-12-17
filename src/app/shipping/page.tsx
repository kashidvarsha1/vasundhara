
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
    <main className="bg-[#F7F2E9]">
      <Header />

      <section className="px-5 py-20 text-center md:px-10 md:py-28">
        <p className="mb-5 text-[10px] tracking-[0.3em] text-[#B89A65]">
          THE VASUNDHARA EXPERIENCE
        </p>

        <h1 className="font-serif text-5xl text-[#542B31] md:text-7xl">
          Shipping Information
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#292820]/70">
          Every drape deserves thoughtful care. Here is a guide
          to how your order would reach you.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-24 md:px-10">
        <div className="border-y border-[#B89A65]/40">
          {shippingDetails.map((item, index) => (
            <article
              key={item.title}
              className="grid gap-4 border-b border-[#B89A65]/30 py-9 last:border-b-0 md:grid-cols-[220px_1fr] md:gap-10"
            >
              <div className="flex items-start gap-4">
                <span className="font-serif text-xl text-[#B89A65]">
                  0{index + 1}
                </span>

                <h2 className="pt-1 text-[10px] tracking-[0.18em] text-[#542B31]">
                  {item.title}
                </h2>
              </div>

              <p className="text-sm leading-8 text-[#292820]/70">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 bg-[#E9E1D5] px-6 py-9 text-center md:px-10">
          <h2 className="font-serif text-3xl text-[#542B31]">
            Need Assistance?
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#292820]/70">
            Have a question about shipping or delivery?
            Our contact page is here to help.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-block border-b border-[#542B31] pb-2 text-[10px] tracking-[0.2em] text-[#542B31] transition hover:text-[#B89A65]"
          >
            CONTACT US
          </Link>
        </div>

        <p className="mt-8 text-center text-[10px] leading-6 text-[#292820]/50">
          Portfolio demonstration only. Shipping details are sample
          content and do not represent an active delivery service.
        </p>
      </section>

      <Footer />
    </main>
  );
}
