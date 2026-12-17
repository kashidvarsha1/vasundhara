
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

type ContactForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    subject: "Product Enquiry",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"error" | "success" | "">("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus("Please complete all required fields.");
      setStatusType("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setStatus("Please enter a valid email address.");
      setStatusType("error");
      return;
    }

    setStatus(
      "Thank you! Your demo enquiry has been validated successfully."
    );
    setStatusType("success");

    setForm({
      name: "",
      email: "",
      subject: "Product Enquiry",
      message: "",
    });
  }

  return (
    <main className="bg-[#F7F2E9] text-[#292820]">
      <Header />

      {/* Page Heading */}
      <section className="px-5 py-20 text-center md:py-24">
        <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
          WE WOULD LOVE TO HEAR FROM YOU
        </p>

        <h1 className="font-serif text-5xl text-[#542B31] md:text-7xl">
          Get in Touch
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-8 text-[#292820]/65">
          Have a question about a saree or need assistance?
          We're here to help make your experience special.
        </p>
      </section>

      {/* Contact Content */}
      <section className="mx-auto grid max-w-[1200px] gap-14 px-5 pb-24 md:grid-cols-2 md:gap-20 md:px-10">

        {/* Contact Information */}
        <div>
          <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
            CONTACT INFORMATION
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#542B31] md:text-5xl">
            Let's Start a
            <br />
            Conversation.
          </h2>

          <p className="mt-6 max-w-md text-sm leading-8 text-[#292820]/65">
            Whether you're exploring our collections or need help
            choosing the right drape, send us your enquiry.
          </p>

          <div className="mt-12 space-y-8">
            <div className="border-b border-[#B89A65]/30 pb-6">
              <p className="text-[9px] tracking-[0.25em] text-[#B89A65]">
                EMAIL
              </p>
              <a
                href="mailto:hello@vasundhara.example"
                className="mt-3 inline-block font-serif text-xl text-[#542B31] transition-colors hover:text-[#B89A65]"
              >
                hello@vasundhara.example
              </a>
              <p className="mt-2 text-[10px] text-[#292820]/45">
                Demo email address — not monitored.
              </p>
            </div>

            <div className="border-b border-[#B89A65]/30 pb-6">
              <p className="text-[9px] tracking-[0.25em] text-[#B89A65]">
                CUSTOMER SUPPORT
              </p>
              <p className="mt-3 font-serif text-xl text-[#542B31]">
                Monday – Saturday
              </p>
              <p className="mt-2 text-sm text-[#292820]/60">
                10:00 AM – 6:00 PM
              </p>
              <p className="mt-2 text-[10px] text-[#292820]/45">
                Illustrative demo support hours.
              </p>
            </div>

            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#B89A65]">
                OUR PROMISE
              </p>
              <p className="mt-3 font-serif text-xl text-[#542B31]">
                Thoughtful Service, Always.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="border border-[#B89A65]/40 bg-white/30 p-7 md:p-10">
          <h2 className="font-serif text-3xl text-[#542B31]">
            Send an Enquiry
          </h2>

          <p className="mt-3 text-xs leading-6 text-[#292820]/60">
            Fill in the details below and we'll be happy to assist.
          </p>

          <form onSubmit={handleSubmit} className="mt-9 space-y-6">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-[10px] tracking-widest text-[#542B31]"
              >
                YOUR NAME *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                autoComplete="name"
                maxLength={100}
                value={form.name}
                onChange={(e) => {
                  setForm({ ...form, name: e.target.value });
                  setStatus("");
                  setStatusType("");
                }}
                placeholder="Enter your name"
                className="w-full border-b border-[#B89A65]/50 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#292820]/35 focus:border-[#542B31]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-[10px] tracking-widest text-[#542B31]"
              >
                EMAIL ADDRESS *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                autoComplete="email"
                maxLength={254}
                value={form.email}
                onChange={(e) => {
                  setForm({ ...form, email: e.target.value });
                  setStatus("");
                  setStatusType("");
                }}
                placeholder="you@example.com"
                className="w-full border-b border-[#B89A65]/50 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#292820]/35 focus:border-[#542B31]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-[10px] tracking-widest text-[#542B31]"
              >
                ENQUIRY TYPE
              </label>
              <select
                id="contact-subject"
                value={form.subject}
                onChange={(e) =>
                  setForm({ ...form, subject: e.target.value })
                }
                className="w-full border-b border-[#B89A65]/50 bg-transparent py-3 text-sm outline-none focus:border-[#542B31]"
              >
                <option>Product Enquiry</option>
                <option>Order Assistance</option>
                <option>Shipping & Delivery</option>
                <option>Returns & Exchange</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-[10px] tracking-widest text-[#542B31]"
              >
                YOUR MESSAGE *
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                maxLength={2000}
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  setStatus("");
                  setStatusType("");
                }}
                placeholder="How can we help you?"
                className="w-full resize-none border-b border-[#B89A65]/50 bg-transparent py-3 text-sm outline-none transition-colors placeholder:text-[#292820]/35 focus:border-[#542B31]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#542B31] px-6 py-4 text-[10px] tracking-[0.2em] text-[#F7F2E9] transition-colors hover:bg-[#3E2025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65]"
            >
              SUBMIT ENQUIRY
            </button>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className={`text-center text-xs leading-6 ${
                  statusType === "error"
                    ? "text-red-700"
                    : "text-[#542B31]"
                }`}
              >
                {status}
              </p>
            )}
          </form>

          <p className="mt-6 text-center text-[10px] leading-5 text-[#292820]/45">
            Portfolio demo — enquiries are validated in the browser
            but are not actually sent or stored.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
