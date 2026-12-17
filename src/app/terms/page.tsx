import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const sections = [
  {
    title: "1. About This Website",
    content:
      "VASUNDHARA is a fictional e-commerce website created as a portfolio project to demonstrate website design and development skills. It does not represent a real operating store.",
  },
  {
    title: "2. Products and Pricing",
    content:
      "All product names, descriptions, images, prices, offers and availability shown on this website are sample demonstration content. They are not real product listings or commercial offers.",
  },
  {
    title: "3. Orders and Payments",
    content:
      "This portfolio website does not accept or process real customer orders or payments. Any checkout or order-related interface is provided only for demonstration purposes.",
  },
  {
    title: "4. Website Usage",
    content:
      "Visitors may explore the website for personal and demonstration purposes. Users should not attempt to disrupt the website, misuse its features or access restricted areas without authorization.",
  },
  {
    title: "5. Intellectual Property",
    content:
      "The VASUNDHARA name, visual identity, website layout and original design elements are part of this fictional portfolio concept. Third-party images or assets, if used, remain subject to their respective owners' rights and licenses.",
  },
  {
    title: "6. External Links",
    content:
      "The website may contain links to external websites. VASUNDHARA is not responsible for the content, availability or policies of third-party websites.",
  },
  {
    title: "7. Limitation of Liability",
    content:
      "This website is provided as a demonstration project. No real product, delivery, payment or customer service guarantee is offered through it.",
  },
  {
    title: "8. Changes to These Terms",
    content:
      "These sample terms may be updated as the portfolio project evolves. They are illustrative content and are not intended to serve as legally binding commercial terms.",
  },
];

export default function TermsPage() {
  return (
    <main className="bg-[#F7F2E9]">
      <Header />

      <section className="px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
              VASUNDHARA
            </p>

            <h1 className="font-serif text-5xl text-[#542B31] md:text-7xl">
              Terms & Conditions
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#292820]/65">
              Please read these sample terms to understand the purpose and
              intended use of this portfolio website.
            </p>

            <div className="mx-auto mt-8 h-px w-16 bg-[#B89A65]" />
          </div>

          <div className="mb-10 border border-[#B89A65]/40 bg-[#E9E1D5]/60 p-5 md:p-7">
            <p className="text-xs font-semibold tracking-[0.15em] text-[#542B31]">
              PORTFOLIO PROJECT DISCLAIMER
            </p>
            <p className="mt-3 text-sm leading-7 text-[#292820]/75">
              VASUNDHARA is a fictional brand developed for portfolio and
              educational purposes. This page contains illustrative terms
              only and is not legal advice or an operative commercial
              agreement. A real business must obtain professionally reviewed
              terms before launch.
            </p>
          </div>

          <div className="space-y-9">
            {sections.map((section) => (
              <section
                key={section.title}
                className="border-b border-[#B89A65]/25 pb-7"
              >
                <h2 className="font-serif text-2xl text-[#542B31] md:text-3xl">
                  {section.title}
                </h2>

                <p className="mt-3 text-sm leading-8 text-[#292820]/70">
                  {section.content}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-[#292820]/65">
              Have a question about this portfolio project?
            </p>

            <Link
              href="/contact"
              className="mt-4 inline-block border-b border-[#542B31] pb-1 text-xs tracking-[0.2em] text-[#542B31] transition hover:text-[#B89A65]"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}