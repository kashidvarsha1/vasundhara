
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
    <section className="bg-[#E9E1D5] px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
          A NOTE FROM VASUNDHARA
        </p>

        <h2 className="font-serif text-5xl leading-tight text-[#542B31] md:text-6xl">
          Elegance, Delivered.
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#292820]/70">
          Be the first to discover new collections, timeless
          inspirations and stories woven with tradition.
        </p>

        <form
          className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row"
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
            className="min-w-0 flex-1 border border-[#B89A65]/50 bg-[#F7F2E9] px-5 py-4 text-sm text-[#292820] outline-none placeholder:text-[#292820]/45 focus:border-[#542B31]"
          />

          <button
            type="submit"
            className="bg-[#542B31] px-8 py-4 text-xs tracking-[0.16em] text-[#F7F2E9] transition-colors hover:bg-[#292820]"
          >
            SUBSCRIBE →
          </button>
        </form>

        {message && (
          <p
            id="newsletter-message"
            role="status"
            aria-live="polite"
            className={`mt-4 text-xs ${
              messageType === "error"
                ? "text-red-700"
                : "text-[#542B31]"
            }`}
          >
            {message}
          </p>
        )}

        <p className="mt-5 text-[10px] text-[#292820]/50">
          Join us for updates on collections and stories.
        </p>

        <p className="mt-2 text-[9px] text-[#292820]/40">
          Portfolio demo — email subscriptions are not yet stored.
        </p>
      </div>
    </section>
  );
}
