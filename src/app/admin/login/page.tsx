
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { adminLogin } from "@/services/authService";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      await adminLogin(email.trim(), password);
      router.replace("/admin");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F2E9] p-4 sm:p-6">
      <div className="grid min-h-[620px] w-full max-w-5xl overflow-hidden border border-[#E9E1D5] bg-white shadow-[0_20px_70px_rgba(41,40,32,0.07)] lg:grid-cols-2">

        {/* Brand Panel */}
        <section className="relative flex min-h-[250px] flex-col justify-between overflow-hidden bg-[#542B31] px-7 py-8 text-white sm:px-10 sm:py-10 lg:min-h-[680px] lg:px-12 lg:py-12">

          {/* Decorative circles */}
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
            className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full border border-[#B89A65]/20"
          />

          <div className="relative z-10">
            <Link
              href="/"
              className="inline-block font-serif text-xl tracking-[0.17em] text-white transition hover:text-[#D8C39B] sm:text-2xl"
            >
              VASUNDHARA
            </Link>

            <p className="mt-2 text-[8px] tracking-[0.3em] text-[#D8C39B] sm:text-[9px]">
              ROOTED IN INDIA. COMPOSED FOR THE WORLD.
            </p>
          </div>

          <div className="relative z-10 my-10 lg:my-0">
            <div className="mb-6 h-px w-12 bg-[#B89A65]" />

            <p className="mb-4 text-[9px] tracking-[0.3em] text-[#D8C39B]">
              THE ART OF ADMINISTRATION
            </p>

            <h1 className="max-w-sm font-serif text-4xl leading-[1.15] sm:text-5xl lg:text-[54px]">
              Every detail
              <br />
              shapes a
              <br />
              <span className="italic text-[#D8C39B]">
                beautiful world.
              </span>
            </h1>

            <p className="mt-6 max-w-sm text-xs leading-7 text-white/65 sm:text-sm">
              A dedicated space to manage your collections, oversee
              orders and nurture the VASUNDHARA experience.
            </p>
          </div>

          <div className="relative z-10 hidden border-t border-white/15 pt-5 lg:block">
            <p className="text-[9px] tracking-[0.2em] text-white/45">
              VASUNDHARA ADMINISTRATION
            </p>
          </div>
        </section>

        {/* Login Panel */}
        <section className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-14">
          <div className="w-full max-w-sm">

            <div className="mb-9">
              <p className="mb-3 text-[9px] tracking-[0.25em] text-[#B89A65]">
                PRIVATE ACCESS
              </p>

              <h2 className="font-serif text-3xl text-[#542B31] sm:text-4xl">
                Welcome back.
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#292820]/55">
                Sign in to access your store administration.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[10px] font-medium tracking-[0.12em] text-[#292820]/75"
                >
                  EMAIL ADDRESS
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  required
                  autoComplete="username"
                  className="w-full border border-[#E9E1D5] bg-[#FCFAF6] px-4 py-3.5 text-sm text-[#292820] outline-none transition placeholder:text-[#292820]/35 focus:border-[#B89A65] focus:bg-white"
                />
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="password"
                    className="block text-[10px] font-medium tracking-[0.12em] text-[#292820]/75"
                  >
                    PASSWORD
                  </label>
                </div>

                <div className="flex items-center border border-[#E9E1D5] bg-[#FCFAF6] transition focus-within:border-[#B89A65] focus-within:bg-white">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    required
                    autoComplete="current-password"
                    className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm text-[#292820] outline-none placeholder:text-[#292820]/35"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="px-4 py-3 text-[9px] tracking-wider text-[#542B31]/65 transition hover:text-[#B89A65]"
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700"
                >
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 bg-[#542B31] px-5 py-4 text-[10px] font-medium tracking-[0.2em] text-white transition hover:bg-[#402126] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    SIGNING IN
                  </>
                ) : (
                  <>
                    SIGN IN
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>
            </form>

            {/* Back to Store */}
            <div className="mt-9 border-t border-[#E9E1D5] pt-6">
              <Link
                href="/"
                className="text-[9px] tracking-[0.16em] text-[#542B31] transition hover:text-[#B89A65]"
              >
                ← BACK TO STOREFRONT
              </Link>

              <p className="mt-6 text-[9px] leading-5 text-[#292820]/35">
                AUTHORIZED PERSONNEL ONLY
                <br />
                © 2026 VASUNDHARA. ALL RIGHTS RESERVED.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
