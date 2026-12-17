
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
    <main className="bg-[#F7F2E9]">
      <Header />

      <section className="px-5 py-20 text-center md:px-10 md:py-28">
        <p className="mb-5 text-[10px] tracking-[0.3em] text-[#B89A65]">
          WE ARE HERE TO HELP
        </p>

        <h1 className="font-serif text-5xl text-[#542B31] md:text-7xl">
          Frequently Asked Questions
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#292820]/70">
          Find answers to common questions about our collections
          and the VASUNDHARA shopping experience.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-24 md:px-10">
        <div className="border-t border-[#B89A65]/40">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                key={faq.question}
                className="border-b border-[#B89A65]/40"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="flex w-full items-center justify-between gap-5 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65]"
                >
                  <span className="font-serif text-xl text-[#542B31] md:text-2xl">
                    {faq.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl text-[#B89A65]"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <p
                    id={answerId}
                    className="max-w-2xl pb-7 pr-8 text-sm leading-8 text-[#292820]/70"
                  >
                    {faq.answer}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-16 bg-[#E9E1D5] px-6 py-10 text-center">
          <h2 className="font-serif text-3xl text-[#542B31]">
            Still Have Questions?
          </h2>

          <p className="mt-3 text-sm text-[#292820]/70">
            We would love to hear from you.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-block border-b border-[#542B31] pb-2 text-[10px] tracking-[0.2em] text-[#542B31] transition hover:text-[#B89A65] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65]"
          >
            CONTACT US
          </Link>
        </div>

        <p className="mt-8 text-center text-[10px] leading-6 text-[#292820]/50">
          VASUNDHARA is a fictional portfolio demonstration.
          All information is sample content.
        </p>
      </section>

      <Footer />
    </main>
  );
}
