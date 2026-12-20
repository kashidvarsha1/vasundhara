
"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"error" | "success" | "">("");

  function handleSubscribe() {
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    setMessage(
      "Thank you! Your email is valid. Newsletter subscriptions will be available soon."
    );
    setMessageType("success");
    setEmail("");
  }

  return (
    <section className="bg-[#E9E1D5] px-3 py-14 sm:px-5 sm:py-16 md:px-10 md:py-24">
      <div className="mx-auto w-full max-w-3xl text-center">

        <p className="mb-4 text-[9px] tracking-[0.3em] text-[#B89A65] md:text-[10px]">
          A NOTE FROM VASUNDHARA
        </p>

        <h2 className="font-serif text-[40px] leading-[1.12] text-[#542B31] sm:text-5xl md:text-6xl">
          Elegance, Delivered.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-[13px] leading-7 text-[#292820]/70 md:max-w-lg md:text-sm">
          Be the first to discover new collections, timeless
          inspirations and stories woven with tradition.
        </p>

        {/* Newsletter Form */}
        <form
          className="mx-auto mt-8 flex w-full max-w-2xl flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-0"
          onSubmit={(e) => {
            e.preventDefault();
            handleSubscribe();
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
              setMessageType("");
            }}
            placeholder="Enter your email address"
            aria-label="Email address"
            aria-invalid={messageType === "error"}
            aria-describedby={message ? "newsletter-message" : undefined}
            className="h-[68px] w-full min-w-0 flex-1 border border-[#B89A65]/50 bg-[#F7F2E9] px-5 text-base text-[#292820] outline-none placeholder:text-[#292820]/55 transition-colors focus:border-[#542B31] sm:h-14 sm:border-r-0 md:px-6 md:text-sm"
          />

          <button
            type="submit"
            className="h-[60px] w-full shrink-0 bg-[#542B31] px-8 text-[10px] tracking-[0.18em] text-[#F7F2E9] transition-colors duration-300 hover:bg-[#292820] sm:h-14 sm:w-[170px] md:text-xs"
          >
            SUBSCRIBE →
          </button>
        </form>

        {message && (
          <p
            id="newsletter-message"
            role="status"
            aria-live="polite"
            className={`mt-4 text-xs leading-6 ${
              messageType === "error"
                ? "text-red-700"
                : "text-[#542B31]"
            }`}
          >
            {message}
          </p>
        )}

        <p className="mt-5 text-[10px] leading-5 text-[#292820]/50">
          Join us for updates on collections and stories.
        </p>

        <p className="mt-2 text-[9px] text-[#292820]/40">
          Portfolio demo — email subscriptions are not yet stored.
        </p>

      </div>
    </section>
  );
}
