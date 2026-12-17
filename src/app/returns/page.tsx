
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
    <main className="bg-[#F7F2E9]">
      <Header />

      <section className="px-5 py-20 text-center md:px-10 md:py-28">
        <p className="mb-5 text-[10px] tracking-[0.3em] text-[#B89A65]">
          CUSTOMER CARE
        </p>

        <h1 className="font-serif text-5xl text-[#542B31] md:text-7xl">
          Returns & Exchanges
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#292820]/70">
          We believe every saree should feel special.
          Here is how returns and exchanges are illustrated
          in our demonstration store.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-24 md:px-10">
        <div className="bg-[#E9E1D5] px-6 py-9 md:px-10">
          <p className="text-[10px] tracking-[0.2em] text-[#B89A65]">
            PLEASE NOTE
          </p>

          <h2 className="mt-3 font-serif text-3xl text-[#542B31]">
            A thoughtful shopping experience
          </h2>

          <p className="mt-4 text-sm leading-8 text-[#292820]/70">
            This is a fictional portfolio project. No actual
            purchases, returns, refunds or exchanges can be
            requested through this website.
          </p>
        </div>

        <h2 className="mb-8 mt-16 font-serif text-3xl text-[#542B31]">
          How It Would Work
        </h2>

        <div className="border-y border-[#B89A65]/40">
          {returnSteps.map((step) => (
            <article
              key={step.number}
              className="grid gap-4 border-b border-[#B89A65]/30 py-9 last:border-b-0 md:grid-cols-[180px_1fr] md:gap-10"
            >
              <div className="flex items-start gap-4">
                <span className="font-serif text-xl text-[#B89A65]">
                  {step.number}
                </span>

                <h3 className="pt-1 text-[10px] tracking-[0.18em] text-[#542B31]">
                  {step.title}
                </h3>
              </div>

              <p className="text-sm leading-8 text-[#292820]/70">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <h2 className="font-serif text-3xl text-[#542B31]">
            Have Questions?
          </h2>

          <p className="mt-3 text-sm text-[#292820]/70">
            Visit our contact page for assistance.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-block border-b border-[#542B31] pb-2 text-[10px] tracking-[0.2em] text-[#542B31] hover:text-[#B89A65]"
          >
            CONTACT US
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
