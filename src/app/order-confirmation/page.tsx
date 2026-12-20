
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

type ConfirmationState =
  | "loading"
  | "cod"
  | "demo-success"
  | "demo-failure"
  | "missing";

function StatusIcon({ state }: { state: ConfirmationState }) {
  if (state === "loading") {
    return (
      <div
        className="h-7 w-7 animate-spin rounded-full border-2 border-[#B89A65]/30 border-t-[#542B31]"
        aria-hidden="true"
      />
    );
  }

  const isFailure = state === "demo-failure";

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`h-7 w-7 ${
        isFailure ? "text-[#542B31]" : "text-[#542B31]"
      }`}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {isFailure ? (
        <path d="M18 6 6 18M6 6l12 12" />
      ) : (
        <path d="m5 12 4 4L19 6" />
      )}
    </svg>
  );
}

export default function OrderConfirmationPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [confirmationState, setConfirmationState] =
    useState<ConfirmationState>("loading");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const order = params.get("order") || "";
    const payment = params.get("payment");
    const status = params.get("status");

    if (payment === "demo" && status === "success") {
      setConfirmationState("demo-success");
      return;
    }

    if (payment === "demo" && status === "failure") {
      setConfirmationState("demo-failure");
      return;
    }

    if (order.trim()) {
      setOrderNumber(order.trim());
      setConfirmationState("cod");
      return;
    }

    setConfirmationState("missing");
  }, []);

  const isDemoSuccess = confirmationState === "demo-success";
  const isDemoFailure = confirmationState === "demo-failure";

  const pageLabel =
    confirmationState === "cod"
      ? "ORDER RECEIVED"
      : isDemoSuccess || isDemoFailure
        ? "PAYMENT DEMO"
        : "VASUNDHARA";

  return (
    <main className="min-h-screen bg-[#F7F2E9]">
      <Header />

      <section className="flex min-h-[65vh] items-center justify-center px-4 py-12 sm:px-5 sm:py-16">
        <div className="w-full max-w-2xl border border-[#B89A65]/40 bg-white/45 px-5 py-10 text-center sm:px-12 sm:py-16">
          <div
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full border ${
              isDemoFailure
                ? "border-[#542B31]/40 bg-[#542B31]/5"
                : "border-[#B89A65]/60 bg-[#B89A65]/5"
            }`}
            aria-hidden="true"
          >
            <StatusIcon state={confirmationState} />
          </div>

          {confirmationState === "loading" ? (
            <div
              className="mt-8"
              role="status"
              aria-live="polite"
            >
              <p className="text-[10px] tracking-[0.25em] text-[#542B31]">
                PREPARING YOUR CONFIRMATION...
              </p>
            </div>
          ) : confirmationState === "cod" ? (
            <div aria-live="polite">
              <p className="mt-8 text-[9px] tracking-[0.3em] text-[#B89A65]">
                VASUNDHARA · {pageLabel}
              </p>

              <h1 className="mt-4 font-serif text-3xl leading-tight text-[#542B31] sm:text-5xl">
                Thank you for your order.
              </h1>

              <p className="mx-auto mt-5 max-w-md text-xs leading-7 text-[#292820]/65 sm:text-sm">
                Your order has been successfully submitted. We appreciate
                your choice and look forward to bringing this selection
                to you.
              </p>

              <div className="mx-auto mt-9 max-w-md border-y border-[#B89A65]/35 py-6">
                <p className="text-[9px] tracking-[0.2em] text-[#292820]/50">
                  YOUR ORDER REFERENCE
                </p>

                <p className="mt-3 break-all font-serif text-xl tracking-wider text-[#542B31] sm:text-2xl">
                  {orderNumber}
                </p>
              </div>

              <div className="mx-auto mt-7 max-w-md bg-[#F7F2E9] p-5 text-left">
                <p className="text-xs font-medium text-[#542B31]">
                  Payment method: Cash on Delivery
                </p>

                <p className="mt-2 text-[10px] leading-6 text-[#292820]/60">
                  This is a portfolio demo order. No online payment has
                  been collected. Keep your order reference for future
                  reference.
                </p>
              </div>

              <Link
                href="/shop"
                className="mt-9 inline-block w-full bg-[#542B31] px-9 py-4 text-[9px] tracking-[0.2em] text-white transition hover:bg-[#3D1E23] sm:w-auto"
              >
                CONTINUE EXPLORING →
              </Link>
            </div>
          ) : isDemoSuccess ? (
            <div aria-live="polite">
              <p className="mt-8 text-[9px] tracking-[0.3em] text-[#B89A65]">
                VASUNDHARA · {pageLabel}
              </p>

              <h1 className="mt-4 font-serif text-3xl leading-tight text-[#542B31] sm:text-5xl">
                Demo payment completed.
              </h1>

              <p className="mx-auto mt-5 max-w-md text-xs leading-7 text-[#292820]/65 sm:text-sm">
                You have successfully completed the simulated payment
                experience. This demonstrates the online checkout flow
                of the VASUNDHARA portfolio project.
              </p>

              <div className="mx-auto mt-9 max-w-md border-y border-[#B89A65]/35 py-6">
                <p className="text-[9px] tracking-[0.2em] text-[#292820]/50">
                  PAYMENT EXPERIENCE
                </p>

                <p className="mt-3 font-serif text-xl text-[#542B31] sm:text-2xl">
                  DEMO SUCCESS
                </p>
              </div>

              <div className="mx-auto mt-7 max-w-md bg-[#F7F2E9] p-5 text-left">
                <p className="text-xs font-medium text-[#542B31]">
                  Simulation only · No actual payment
                </p>

                <p className="mt-2 text-[10px] leading-6 text-[#292820]/60">
                  No money was collected, no real payment was verified,
                  and no order was created. Your shopping bag has not
                  been converted into a purchase.
                </p>
              </div>

              <Link
                href="/cart"
                className="mt-9 inline-block w-full bg-[#542B31] px-9 py-4 text-[9px] tracking-[0.2em] text-white transition hover:bg-[#3D1E23] sm:w-auto"
              >
                RETURN TO SHOPPING BAG →
              </Link>
            </div>
          ) : isDemoFailure ? (
            <div aria-live="polite">
              <p className="mt-8 text-[9px] tracking-[0.3em] text-[#B89A65]">
                VASUNDHARA · {pageLabel}
              </p>

              <h1 className="mt-4 font-serif text-3xl leading-tight text-[#542B31] sm:text-5xl">
                Payment not completed.
              </h1>

              <p className="mx-auto mt-5 max-w-md text-xs leading-7 text-[#292820]/65 sm:text-sm">
                This simulated payment was not completed. You can return
                to checkout and try the demo again or choose Cash on
                Delivery.
              </p>

              <div className="mx-auto mt-7 max-w-md bg-[#F7F2E9] p-5 text-left">
                <p className="text-xs font-medium text-[#542B31]">
                  Demo transaction unsuccessful
                </p>

                <p className="mt-2 text-[10px] leading-6 text-[#292820]/60">
                  No actual payment was attempted or collected. No order
                  was created, and your shopping bag has been retained.
                </p>
              </div>

              <Link
                href="/checkout"
                className="mt-9 inline-block w-full bg-[#542B31] px-9 py-4 text-[9px] tracking-[0.2em] text-white transition hover:bg-[#3D1E23] sm:w-auto"
              >
                RETURN TO CHECKOUT →
              </Link>
            </div>
          ) : (
            <div aria-live="polite">
              <p className="mt-8 text-[9px] tracking-[0.3em] text-[#B89A65]">
                VASUNDHARA
              </p>

              <h1 className="mt-4 font-serif text-3xl leading-tight text-[#542B31] sm:text-4xl">
                No order reference found.
              </h1>

              <p className="mx-auto mt-4 max-w-sm text-xs leading-6 text-[#292820]/60">
                We couldn't find an order reference in this page address.
                Please visit the shop to continue exploring.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/shop"
                  className="inline-block bg-[#542B31] px-9 py-4 text-[9px] tracking-[0.2em] text-white transition hover:bg-[#3D1E23]"
                >
                  EXPLORE COLLECTION →
                </Link>

                <Link
                  href="/"
                  className="inline-block border border-[#542B31]/50 px-9 py-4 text-[9px] tracking-[0.2em] text-[#542B31] transition hover:bg-[#542B31] hover:text-white"
                >
                  BACK TO HOME
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
