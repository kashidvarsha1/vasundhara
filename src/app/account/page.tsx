
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

type AccountMode = "login" | "register";
type MessageType = "error" | "info" | "";

export default function AccountPage() {
  const [mode, setMode] = useState<AccountMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<MessageType>("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  function clearFeedback() {
    setMessage("");
    setMessageType("");
  }

  function changeMode(nextMode: AccountMode) {
    setMode(nextMode);
    clearFeedback();
    setShowPassword(false);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    clearFeedback();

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

      <section className="px-4 py-12 sm:px-6 sm:py-16 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1100px] overflow-hidden border border-[#E9E1D5] bg-white shadow-[0_20px_70px_rgba(41,40,32,0.06)] md:grid-cols-2">

          {/* Brand Panel */}
          <section className="relative flex min-h-[390px] flex-col justify-between overflow-hidden bg-[#542B31] px-7 py-9 text-[#F7F2E9] sm:px-10 sm:py-12 md:min-h-[680px] md:px-12 md:py-14">

            {/* Decorative elements */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full border border-white/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full border border-[#B89A65]/20"
            />

            <div className="relative z-10">
              <p className="text-[9px] tracking-[0.3em] text-[#D8C39B]">
                THE WORLD OF VASUNDHARA
              </p>

              <h1 className="mt-7 max-w-md font-serif text-4xl leading-[1.15] sm:text-5xl md:text-[54px]">
                Elegance
                <br />
                Begins
                <br />
                <span className="italic text-[#D8C39B]">Here.</span>
              </h1>

              <div className="mt-7 h-px w-14 bg-[#B89A65]" />

              <p className="mt-6 max-w-sm text-xs leading-7 text-white/65 sm:text-sm">
                Discover timeless drapes, explore beautiful collections
                and make every occasion a story worth remembering.
              </p>
            </div>

            <div className="relative z-10 mt-12 border-t border-white/15 pt-6">
              <p className="font-serif text-lg text-[#D8C39B] sm:text-xl">
                Elegance Woven in Every Thread.
              </p>

              <p className="mt-3 text-[8px] tracking-[0.25em] text-white/40">
                ROOTED IN INDIA. COMPOSED FOR THE WORLD.
              </p>
            </div>
          </section>

          {/* Form Panel */}
          <section className="flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-14 md:px-12 lg:px-14">
            <div>
              <p className="text-[9px] tracking-[0.25em] text-[#B89A65]">
                YOUR PERSONAL SPACE
              </p>

              <h2 className="mt-4 font-serif text-3xl text-[#542B31] sm:text-4xl">
                {mode === "login" ? "Welcome Back." : "Join Our World."}
              </h2>

              <p className="mt-3 text-xs leading-6 text-[#292820]/55 sm:text-sm">
                {mode === "login"
                  ? "Sign in to continue your journey with us."
                  : "Create an account and discover timeless elegance."}
              </p>
            </div>

            {/* Mode Switch */}
            <div className="mt-9 grid grid-cols-2 border-b border-[#E9E1D5]">
              <button
                type="button"
                onClick={() => changeMode("login")}
                aria-pressed={mode === "login"}
                className={`border-b-2 pb-4 text-[9px] tracking-[0.16em] transition-colors sm:text-[10px] ${
                  mode === "login"
                    ? "border-[#542B31] text-[#542B31]"
                    : "border-transparent text-[#292820]/40 hover:text-[#542B31]"
                }`}
              >
                SIGN IN
              </button>

              <button
                type="button"
                onClick={() => changeMode("register")}
                aria-pressed={mode === "register"}
                className={`border-b-2 pb-4 text-[9px] tracking-[0.16em] transition-colors sm:text-[10px] ${
                  mode === "register"
                    ? "border-[#542B31] text-[#542B31]"
                    : "border-transparent text-[#292820]/40 hover:text-[#542B31]"
                }`}
              >
                CREATE ACCOUNT
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {mode === "register" && (
                <div>
                  <label
                    htmlFor="account-name"
                    className="mb-2 block text-[9px] tracking-[0.16em] text-[#292820]/65"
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
                      setForm((current) => ({
                        ...current,
                        name: e.target.value,
                      }));
                      clearFeedback();
                    }}
                    placeholder="Your full name"
                    className="w-full border border-[#E9E1D5] bg-[#FCFAF6] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#292820]/35 focus:border-[#B89A65] focus:bg-white"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="account-email"
                  className="mb-2 block text-[9px] tracking-[0.16em] text-[#292820]/65"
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
                    setForm((current) => ({
                      ...current,
                      email: e.target.value,
                    }));
                    clearFeedback();
                  }}
                  placeholder="you@example.com"
                  className="w-full border border-[#E9E1D5] bg-[#FCFAF6] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#292820]/35 focus:border-[#B89A65] focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="account-password"
                  className="mb-2 block text-[9px] tracking-[0.16em] text-[#292820]/65"
                >
                  PASSWORD
                </label>

                <div className="flex items-center border border-[#E9E1D5] bg-[#FCFAF6] transition focus-within:border-[#B89A65] focus-within:bg-white">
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
                      setForm((current) => ({
                        ...current,
                        password: e.target.value,
                      }));
                      clearFeedback();
                    }}
                    placeholder="Minimum 8 characters"
                    className="min-w-0 w-full bg-transparent px-4 py-3.5 text-sm outline-none placeholder:text-[#292820]/35"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="shrink-0 px-4 py-3 text-[9px] tracking-wider text-[#542B31]/65 transition hover:text-[#B89A65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B89A65]"
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              {mode === "login" && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setMessage(
                        "Password recovery will be available after authentication is connected."
                      );
                      setMessageType("info");
                    }}
                    className="text-[9px] tracking-[0.08em] text-[#542B31] underline underline-offset-4 transition hover:text-[#B89A65]"
                  >
                    FORGOT PASSWORD?
                  </button>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 bg-[#542B31] px-6 py-4 text-[9px] tracking-[0.2em] text-white transition-colors hover:bg-[#402126] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89A65]"
              >
                {mode === "login" ? "SIGN IN" : "CREATE MY ACCOUNT"}

                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>

              {/* Feedback */}
              {message && (
                <p
                  role={messageType === "error" ? "alert" : "status"}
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

            {/* Demo Disclosure */}
            <div className="mt-8 border-t border-[#E9E1D5] pt-5">
              <p className="text-center text-[9px] leading-5 text-[#292820]/45">
                Portfolio demonstration — authentication is not connected.
                Your details are not saved or transmitted.
              </p>

              <div className="mt-6 text-center">
                <Link
                  href="/shop"
                  className="text-[9px] tracking-[0.16em] text-[#542B31] underline underline-offset-4 transition hover:text-[#B89A65]"
                >
                  CONTINUE SHOPPING
                </Link>
              </div>
            </div>
          </section>
        </div>
      </section>

      <Footer />
    </main>
  );
}
