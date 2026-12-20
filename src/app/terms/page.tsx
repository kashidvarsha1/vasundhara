
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const sections = [
  {
    number: "01",
    title: "About This Website",
    content:
      "VASUNDHARA is a fictional e-commerce website created as a portfolio project to demonstrate website design and development skills. It does not represent a real operating store.",
  },
  {
    number: "02",
    title: "Products and Pricing",
    content:
      "All product names, descriptions, images, prices, offers and availability shown on this website are sample demonstration content. They are not real product listings or commercial offers.",
  },
  {
    number: "03",
    title: "Orders and Payments",
    content:
      "This portfolio website does not accept or process real customer orders or payments. Any checkout or order-related interface is provided only for demonstration purposes.",
  },
  {
    number: "04",
    title: "Website Usage",
    content:
      "Visitors may explore the website for personal and demonstration purposes. Users should not attempt to disrupt the website, misuse its features or access restricted areas without authorization.",
  },
  {
    number: "05",
    title: "Intellectual Property",
    content:
      "The VASUNDHARA name, visual identity, website layout and original design elements are part of this fictional portfolio concept. Third-party images or assets, if used, remain subject to their respective owners' rights and licenses.",
  },
  {
    number: "06",
    title: "External Links",
    content:
      "The website may contain links to external websites. VASUNDHARA is not responsible for the content, availability or policies of third-party websites.",
  },
  {
    number: "07",
    title: "Limitation of Liability",
    content:
      "This website is provided as a demonstration project. No real product, delivery, payment or customer service guarantee is offered through it.",
  },
  {
    number: "08",
    title: "Changes to These Terms",
    content:
      "These sample terms may be updated as the portfolio project evolves. They are illustrative content and are not intended to serve as legally binding commercial terms.",
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F7F2E9]">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full border border-[#B89A65]/15 md:-right-12 md:top-0 md:h-[420px] md:w-[420px]"
        />

        <div className="relative mx-auto max-w-5xl text-center">
          <p className="mb-5 text-[10px] font-medium tracking-[0.35em] text-[#B89A65]">
            VASUNDHARA · THE UNFOLDING WORLD
          </p>

          <h1 className="font-serif text-5xl leading-[1.1] text-[#542B31] md:text-7xl">
            Terms & Conditions
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#292820]/65 md:text-base">
            Understanding the guidelines and intended use of
            the VASUNDHARA portfolio experience.
          </p>

          <div className="mx-auto mt-9 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B89A65]/50" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#B89A65]" />
            <span className="h-px w-10 bg-[#B89A65]/50" />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto max-w-4xl">

          {/* Portfolio Disclaimer */}
          <div className="relative overflow-hidden border border-[#B89A65]/35 bg-[#E9E1D5]/55 p-6 md:p-9">
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 h-24 w-24 rounded-bl-full border-b border-l border-[#B89A65]/20"
            />

            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#B89A65]" />

                <p className="text-[10px] font-semibold tracking-[0.22em] text-[#542B31]">
                  PORTFOLIO PROJECT DISCLAIMER
                </p>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-8 text-[#292820]/75">
                VASUNDHARA is a fictional brand developed for
                portfolio and educational purposes. This page
                contains illustrative terms only and is not
                legal advice or an operative commercial
                agreement. A real business must obtain
                professionally reviewed terms before launch.
              </p>
            </div>
          </div>

          {/* Terms Sections */}
          <div className="mt-14 md:mt-20">
            <div className="mb-8 flex items-center justify-between border-b border-[#B89A65]/30 pb-5">
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#542B31]">
                TERMS OF USE
              </p>

              <p className="text-[10px] tracking-[0.15em] text-[#292820]/45">
                08 SECTIONS
              </p>
            </div>

            <div>
              {sections.map((section) => (
                <section
                  key={section.number}
                  className="grid grid-cols-[42px_1fr] gap-4 border-b border-[#B89A65]/25 py-7 md:grid-cols-[65px_1fr] md:gap-7 md:py-9"
                >
                  <span className="pt-1 font-serif text-lg text-[#B89A65] md:text-xl">
                    {section.number}
                  </span>

                  <div>
                    <h2 className="font-serif text-xl leading-snug text-[#542B31] md:text-2xl">
                      {section.title}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-[#292820]/70 md:mt-4 md:leading-8">
                      {section.content}
                    </p>
                  </div>
                </section>
              ))}
            </div>
          </div>

          {/* Contact CTA */}
          <div className="mt-16 border border-[#B89A65]/30 bg-[#E9E1D5]/40 px-6 py-10 text-center md:mt-20 md:px-12 md:py-14">
            <p className="mb-4 text-[10px] tracking-[0.25em] text-[#B89A65]">
              WE WOULD LOVE TO HEAR FROM YOU
            </p>

            <h2 className="font-serif text-3xl text-[#542B31] md:text-4xl">
              Have a question?
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#292820]/65">
              Get in touch with us if you have a question
              about this portfolio project.
            </p>

            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 border-b border-[#542B31] pb-2 text-[10px] font-medium tracking-[0.2em] text-[#542B31] transition-colors duration-300 hover:border-[#B89A65] hover:text-[#B89A65]"
            >
              CONTACT US

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          {/* Closing Note */}
          <p className="mt-12 text-center font-serif text-lg italic text-[#542B31]/60">
            Rooted in India. Composed for the world.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
