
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

const initialForm: ContactForm = {
  name: "",
  email: "",
  subject: "Product Enquiry",
  message: "",
};

const inputClass =
  "w-full border border-[#B89A65]/40 bg-[#F7F2E9]/50 px-4 py-3.5 text-sm text-[#292820] outline-none transition placeholder:text-[#292820]/35 focus:border-[#542B31] focus:bg-white/60";

const labelClass =
  "mb-2.5 block text-[9px] tracking-[0.18em] text-[#542B31]";

export default function ContactPage() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState<"error" | "success" | "">("");

  function updateField<K extends keyof ContactForm>(
    field: K,
    value: ContactForm[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setStatus("");
    setStatusType("");
  }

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

    if (name.length < 2) {
      setStatus("Please enter a valid name.");
      setStatusType("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("Please enter a valid email address.");
      setStatusType("error");
      return;
    }

    setStatus(
      "Thank you! Your demo enquiry has been validated successfully."
    );
    setStatusType("success");
    setForm(initialForm);
  }

  return (
    <main className="min-h-screen bg-[#F7F2E9] text-[#292820]">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-16 pt-16 text-center sm:pb-20 sm:pt-20 md:pt-24">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B89A65]/10 sm:h-80 sm:w-80" />

        <div className="relative mx-auto max-w-3xl">
          <p className="mb-5 text-[9px] tracking-[0.3em] text-[#B89A65] sm:text-[10px]">
            WE WOULD LOVE TO HEAR FROM YOU
          </p>

          <h1 className="font-serif text-5xl leading-tight text-[#542B31] sm:text-6xl md:text-7xl">
            Get in Touch
          </h1>

          <div className="mx-auto mt-6 h-px w-12 bg-[#B89A65]" />

          <p className="mx-auto mt-6 max-w-lg text-xs leading-7 text-[#292820]/65 sm:text-sm sm:leading-8">
            Every beautiful experience begins with a conversation.
            Whether you have a question or need assistance, we're
            here to help.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 sm:px-6 md:grid-cols-[0.85fr_1.15fr] md:gap-14 md:px-10 md:pb-28 lg:gap-20">
        {/* Contact Information */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="mb-4 text-[9px] tracking-[0.25em] text-[#B89A65] sm:text-[10px]">
              THE VASUNDHARA EXPERIENCE
            </p>

            <h2 className="font-serif text-4xl leading-[1.15] text-[#542B31] sm:text-5xl">
              Let's Start a
              <br />
              Conversation.
            </h2>

            <p className="mt-6 max-w-md text-xs leading-7 text-[#292820]/65 sm:text-sm sm:leading-8">
              From discovering a new favourite to finding the
              perfect drape, we're here to make every interaction
              thoughtful and meaningful.
            </p>
          </div>

          <div className="mt-10 space-y-0 md:mt-14">
            {/* Email */}
            <div className="border-t border-[#B89A65]/35 py-6">
              <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
                WRITE TO US
              </p>

              <a
                href="mailto:hello@vasundhara.example"
                className="mt-3 inline-block break-all font-serif text-xl text-[#542B31] transition-colors hover:text-[#B89A65] sm:text-2xl"
              >
                hello@vasundhara.example
              </a>

              <p className="mt-2 text-[10px] leading-5 text-[#292820]/45">
                Demo email address · Not monitored.
              </p>
            </div>

            {/* Support */}
            <div className="border-t border-[#B89A65]/35 py-6">
              <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
                SUPPORT HOURS
              </p>

              <p className="mt-3 font-serif text-xl text-[#542B31]">
                Monday – Saturday
              </p>

              <p className="mt-2 text-xs text-[#292820]/60">
                10:00 AM – 6:00 PM
              </p>

              <p className="mt-2 text-[10px] leading-5 text-[#292820]/45">
                Illustrative demo support hours.
              </p>
            </div>

            {/* Brand Promise */}
            <div className="border-y border-[#B89A65]/35 py-6">
              <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
                OUR APPROACH
              </p>

              <p className="mt-3 font-serif text-2xl text-[#542B31]">
                Thoughtful Service,
                <br />
                Always.
              </p>

              <p className="mt-2 text-xs leading-6 text-[#292820]/60">
                Every detail deserves care.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="border border-[#B89A65]/40 bg-white/40 p-5 sm:p-8 md:p-10">
          <div className="border-b border-[#B89A65]/30 pb-6">
            <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
              WE'RE LISTENING
            </p>

            <h2 className="mt-3 font-serif text-3xl text-[#542B31] sm:text-4xl">
              Send an Enquiry
            </h2>

            <p className="mt-3 text-xs leading-6 text-[#292820]/60">
              Share your thoughts with us. We'd love to hear from you.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="contact-name" className={labelClass}>
                YOUR NAME *
              </label>

              <input
                id="contact-name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Enter your name"
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="contact-email" className={labelClass}>
                EMAIL ADDRESS *
              </label>

              <input
                id="contact-email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="contact-subject" className={labelClass}>
                WHAT CAN WE HELP YOU WITH?
              </label>

              <select
                id="contact-subject"
                value={form.subject}
                onChange={(e) => updateField("subject", e.target.value)}
                className={`${inputClass} cursor-pointer`}
              >
                <option>Product Enquiry</option>
                <option>Order Assistance</option>
                <option>Shipping & Delivery</option>
                <option>Returns & Exchange</option>
                <option>Other</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <label
                  htmlFor="contact-message"
                  className="text-[9px] tracking-[0.18em] text-[#542B31]"
                >
                  YOUR MESSAGE *
                </label>

                <span className="text-[9px] tabular-nums text-[#292820]/40">
                  {form.message.length}/2000
                </span>
              </div>

              <textarea
                id="contact-message"
                required
                minLength={5}
                rows={5}
                maxLength={2000}
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Tell us how we can help..."
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Status */}
            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`border p-4 text-xs leading-6 ${
                  statusType === "error"
                    ? "border-red-200 bg-red-50 text-red-800"
                    : "border-[#B89A65]/40 bg-[#F7F2E9] text-[#542B31]"
                }`}
              >
                {status}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 bg-[#542B31] px-6 py-4 text-[9px] tracking-[0.22em] text-[#F7F2E9] transition duration-300 hover:bg-[#3E2025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65] sm:py-5 sm:text-[10px]"
            >
              SUBMIT ENQUIRY

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </form>

          <p className="mt-6 border-t border-[#B89A65]/25 pt-5 text-center text-[9px] leading-5 text-[#292820]/45">
            PORTFOLIO DEMO · ENQUIRIES ARE VALIDATED IN THE BROWSER
            BUT ARE NOT ACTUALLY SENT OR STORED.
          </p>
        </div>
      </section>

      {/* Closing Brand Statement */}
      <section className="border-t border-[#B89A65]/30 bg-[#542B31] px-5 py-14 text-center sm:py-16">
        <p className="text-[9px] tracking-[0.25em] text-[#D6BD91]">
          ROOTED IN INDIA. COMPOSED FOR THE WORLD.
        </p>

        <h2 className="mt-4 font-serif text-3xl text-[#F7F2E9] sm:text-4xl">
          Every thread opens a new world.
        </h2>
      </section>

      <Footer />
    </main>
  );
}
