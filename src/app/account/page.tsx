
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function AccountPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"error" | "info" | "">("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  function changeMode(nextMode: "login" | "register") {
    setMode(nextMode);
    setMessage("");
    setMessageType("");
    setShowPassword(false);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const name = form.name.trim();
    const email = form.email.trim();
    const password = form.password;

    if (mode === "register" && !name) {
      setMessage("Please enter your full name.");
      setMessageType("error");
      return;
    }

    if (mode === "register" && name.length > 100) {
      setMessage("Your name must be within 100 characters.");
      setMessageType("error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      setMessageType("error");
      return;
    }

    if (password.length > 128) {
      setMessage("Password must be within 128 characters.");
      setMessageType("error");
      return;
    }

    setMessage(
      mode === "login"
        ? "Your details are valid. Login will be available after authentication is connected."
        : "Your details are valid. Account registration will be available soon."
    );
    setMessageType("info");
  }

  return (
    <main className="min-h-screen bg-[#F7F2E9] text-[#292820]">
      <Header />

      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1100px] overflow-hidden border border-[#B89A65]/30 md:grid-cols-2">

          {/* Brand Panel */}
          <div className="flex min-h-[420px] flex-col justify-center bg-[#542B31] px-8 py-14 text-center text-[#F7F2E9] md:px-14">
            <p className="text-[10px] tracking-[0.35em] text-[#B89A65]">
              WELCOME TO VASUNDHARA
            </p>

            <h1 className="mt-7 font-serif text-5xl leading-tight md:text-6xl">
              Elegance
              <br />
              Begins Here.
            </h1>

            <p className="mx-auto mt-7 max-w-sm text-sm leading-8 text-[#F7F2E9]/70">
              Discover timeless drapes, explore beautiful collections
              and make every occasion unforgettable.
            </p>

            <div className="mx-auto mt-10 h-px w-16 bg-[#B89A65]" />

            <p className="mt-5 font-serif text-lg text-[#B89A65]">
              Elegance Woven in Every Thread.
            </p>
          </div>

          {/* Form Panel */}
          <div className="flex flex-col justify-center bg-white/30 px-7 py-14 md:px-14">
            <p className="text-[10px] tracking-[0.3em] text-[#B89A65]">
              YOUR PERSONAL SPACE
            </p>

            <h2 className="mt-4 font-serif text-4xl text-[#542B31]">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#292820]/60">
              {mode === "login"
                ? "Sign in to continue your journey with us."
                : "Join us and discover a world of timeless elegance."}
            </p>

            {/* Mode Switch */}
            <div className="mt-9 grid grid-cols-2 border-b border-[#B89A65]/40">
              <button
                type="button"
                onClick={() => changeMode("login")}
                aria-pressed={mode === "login"}
                className={`pb-4 text-[10px] tracking-[0.2em] transition-colors ${
                  mode === "login"
                    ? "border-b-2 border-[#542B31] text-[#542B31]"
                    : "text-[#292820]/45"
                }`}
              >
                SIGN IN
              </button>

              <button
                type="button"
                onClick={() => changeMode("register")}
                aria-pressed={mode === "register"}
                className={`pb-4 text-[10px] tracking-[0.2em] transition-colors ${
                  mode === "register"
                    ? "border-b-2 border-[#542B31] text-[#542B31]"
                    : "text-[#292820]/45"
                }`}
              >
                CREATE ACCOUNT
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {mode === "register" && (
                <div>
                  <label
                    htmlFor="account-name"
                    className="mb-2 block text-[10px] tracking-widest text-[#542B31]"
                  >
                    FULL NAME
                  </label>

                  <input
                    id="account-name"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      setMessage("");
                      setMessageType("");
                    }}
                    placeholder="Your full name"
                    className="w-full border-b border-[#B89A65]/50 bg-transparent py-3 text-sm outline-none focus:border-[#542B31]"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="account-email"
                  className="mb-2 block text-[10px] tracking-widest text-[#542B31]"
                >
                  EMAIL ADDRESS
                </label>

                <input
                  id="account-email"
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={254}
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    setMessage("");
                    setMessageType("");
                  }}
                  placeholder="you@example.com"
                  className="w-full border-b border-[#B89A65]/50 bg-transparent py-3 text-sm outline-none focus:border-[#542B31]"
                />
              </div>

              <div>
                <label
                  htmlFor="account-password"
                  className="mb-2 block text-[10px] tracking-widest text-[#542B31]"
                >
                  PASSWORD
                </label>

                <div className="flex items-center border-b border-[#B89A65]/50">
                  <input
                    id="account-password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    maxLength={128}
                    autoComplete={
                      mode === "login" ? "current-password" : "new-password"
                    }
                    value={form.password}
                    onChange={(e) => {
                      setForm({ ...form, password: e.target.value });
                      setMessage("");
                      setMessageType("");
                    }}
                    placeholder="Minimum 8 characters"
                    className="w-full bg-transparent py-3 text-sm outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="px-2 text-[9px] tracking-widest text-[#542B31]"
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              {mode === "login" && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => {
                      setMessage(
                        "Password recovery will be available after authentication is connected."
                      );
                      setMessageType("info");
                    }}
                    className="text-[10px] text-[#542B31] underline underline-offset-4"
                  >
                    FORGOT PASSWORD?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#542B31] px-6 py-4 text-[10px] tracking-[0.2em] text-[#F7F2E9] transition-colors hover:bg-[#3E2025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65]"
              >
                {mode === "login" ? "SIGN IN" : "CREATE MY ACCOUNT"}
              </button>

              {message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`text-center text-xs leading-6 ${
                    messageType === "error"
                      ? "text-red-700"
                      : "text-[#542B31]"
                  }`}
                >
                  {message}
                </p>
              )}
            </form>

            <p className="mt-8 text-center text-[10px] leading-5 text-[#292820]/45">
              Portfolio demo — authentication is not connected.
              Your details are not saved or transmitted.
            </p>

            <div className="mt-7 text-center">
              <Link
                href="/shop"
                className="text-[10px] tracking-widest text-[#542B31] underline underline-offset-4 hover:text-[#B89A65]"
              >
                CONTINUE SHOPPING
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
