
"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const faqs = [
  {
    question: "What types of sarees are available?",
    answer:
      "VASUNDHARA showcases Banarasi, Paithani, Organza and Handloom-inspired saree collections in this portfolio demonstration.",
  },
  {
    question: "How can I place an order?",
    answer:
      "You can explore products, add them to your cart and wishlist. The checkout and payment process is not connected to a live store yet.",
  },
  {
    question: "Do you offer nationwide delivery?",
    answer:
      "Pan-India delivery is part of the fictional brand concept. No actual shipping service is currently available.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Live order tracking is not available because this is a portfolio demonstration project.",
  },
  {
    question: "Can I return or exchange a saree?",
    answer:
      "The returns and exchanges page illustrates a proposed process. Actual return or exchange requests cannot be placed through this demo.",
  },
  {
    question: "How can I contact VASUNDHARA?",
    answer:
      "You can visit the Contact Us page to explore the sample contact interface.",
  },
  {
    question: "Are the product prices real?",
    answer:
      "No. Product prices, descriptions and inventory are illustrative sample data created for this portfolio project.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-[#F7F2E9]">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-16 pt-24 text-center md:px-10 md:pb-24 md:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full border border-[#B89A65]/10 md:h-80 md:w-80"
        />

        <div className="relative">
          <p className="mb-6 text-[10px] font-medium tracking-[0.35em] text-[#B89A65]">
            THE VASUNDHARA EXPERIENCE
          </p>

          <h1 className="font-serif text-5xl leading-[1.12] text-[#542B31] md:text-7xl">
            Frequently Asked
            <span className="mt-2 block italic">Questions</span>
          </h1>

          <div className="mx-auto mt-8 h-px w-12 bg-[#B89A65]" />

          <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[#292820]/65 md:text-base">
            Everything you would like to know about our collections
            and the world of VASUNDHARA.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto max-w-3xl px-5 pb-24 md:px-10">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-[10px] font-medium tracking-[0.25em] text-[#542B31]">
            YOUR QUESTIONS, ANSWERED
          </p>

          <span className="text-[10px] tracking-[0.15em] text-[#292820]/45">
            {String(faqs.length).padStart(2, "0")} QUESTIONS
          </span>
        </div>

        <div className="border-t border-[#B89A65]/40">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                key={faq.question}
                className={`border-b border-[#B89A65]/40 transition-colors duration-300 ${
                  isOpen ? "bg-[#E9E1D5]/35" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="group flex w-full items-center gap-5 px-3 py-6 text-left transition-colors duration-300 hover:bg-[#E9E1D5]/30 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B89A65] md:gap-7 md:px-5 md:py-7"
                >
                  <span
                    className={`shrink-0 text-[10px] tracking-[0.15em] transition-colors ${
                      isOpen ? "text-[#B89A65]" : "text-[#292820]/35"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span
                    className={`flex-1 font-serif text-lg leading-snug transition-colors md:text-2xl ${
                      isOpen
                        ? "text-[#542B31]"
                        : "text-[#542B31]/85 group-hover:text-[#B89A65]"
                    }`}
                  >
                    {faq.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 border-[#542B31] bg-[#542B31] text-[#F7F2E9]"
                        : "border-[#B89A65]/50 text-[#B89A65] group-hover:border-[#542B31] group-hover:text-[#542B31]"
                    }`}
                  >
                    <span className="text-lg leading-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={answerId}
                    className="px-12 pb-7 pr-10 md:pl-[4.5rem] md:pr-16"
                  >
                    <p className="max-w-2xl text-sm leading-8 text-[#292820]/70">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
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
              WE ARE HERE FOR YOU
            </p>

            <h2 className="font-serif text-3xl text-[#F7F2E9] md:text-4xl">
              Still Have Questions?
            </h2>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#F7F2E9]/65">
              Every conversation begins somewhere.
              We would love to hear from you.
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

        {/* Demo Disclosure */}
        <p className="mx-auto mt-8 max-w-lg text-center text-[10px] leading-6 tracking-wide text-[#292820]/45">
          VASUNDHARA is a fictional portfolio demonstration.
          All information is sample content and does not represent
          an active retail business.
        </p>
      </section>

      <Footer />
    </main>
  );
}
