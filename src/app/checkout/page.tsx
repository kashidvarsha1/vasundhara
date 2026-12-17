
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";

type CheckoutFormData = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

export default function CheckoutPage() {
  const { cartItems, subtotal, isLoaded } = useCart();

  const [step, setStep] = useState<"details" | "review">("details");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [formData, setFormData] = useState<CheckoutFormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [message, setMessage] = useState("");

  const hasStockIssue = cartItems.some(
    (item) =>
      item.product.stock <= 0 ||
      item.quantity > item.product.stock
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

    setMessage("");
  };

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (cartItems.length === 0 || hasStockIssue) {
      setMessage("Please review your shopping bag before continuing.");
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const address = formData.address.trim();
    const city = formData.city.trim();
    const state = formData.state.trim();
    const pincode = formData.pincode.trim();

    if (name.length < 3) {
      setMessage(
        "Please enter a valid full name (at least 3 characters)."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setMessage(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    if (address.length < 10) {
      setMessage("Please enter a complete delivery address.");
      return;
    }

    if (city.length < 2 || state.length < 2) {
      setMessage("Please enter a valid city and state.");
      return;
    }

    if (!/^\d{6}$/.test(pincode)) {
      setMessage("Please enter a valid 6-digit PIN code.");
      return;
    }

    setFormData({
      name,
      email,
      phone,
      address,
      city,
      state,
      pincode,
    });

    setStep("review");
    setMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleEditDetails() {
    setStep("details");
    setMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-[#F7F2E9]">
        <Header />

        <div className="flex min-h-[50vh] items-center justify-center">
          <p className="text-xs tracking-widest text-[#542B31]">
            LOADING CHECKOUT...
          </p>
        </div>

        <Footer />
      </main>
    );
  }

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-[#F7F2E9]">
        <Header />

        <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 text-center">
          <h1 className="font-serif text-4xl text-[#542B31]">
            Your bag is empty.
          </h1>

          <p className="mt-4 text-sm text-[#292820]/60">
            Add your favourite sarees before proceeding to checkout.
          </p>

          <Link
            href="/shop"
            className="mt-7 bg-[#542B31] px-7 py-4 text-[10px] tracking-widest text-white"
          >
            EXPLORE COLLECTION →
          </Link>
        </section>

        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F2E9]">
      <Header />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-10 md:py-20">
        {/* Page Heading */}
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-[10px] tracking-[0.3em] text-[#B89A65]">
            ALMOST YOURS
          </p>

          <h1 className="font-serif text-4xl text-[#542B31] sm:text-5xl md:text-6xl">
            Checkout
          </h1>

          <p className="mt-4 text-sm text-[#292820]/60">
            {step === "details"
              ? "Complete your delivery details to continue."
              : "Review your details before proceeding."}
          </p>
        </div>

        {/* Checkout Progress */}
        <div className="mx-auto mb-10 flex max-w-md items-center justify-center">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#542B31] text-xs text-white">
              1
            </span>

            <span className="text-[9px] tracking-widest text-[#542B31] sm:text-[10px]">
              DETAILS
            </span>
          </div>

          <div className="mx-4 h-px flex-1 bg-[#B89A65]/50" />

          <div className="flex items-center gap-2">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs ${
                step === "review"
                  ? "bg-[#542B31] text-white"
                  : "border border-[#B89A65] text-[#292820]/50"
              }`}
            >
              2
            </span>

            <span
              className={`text-[9px] tracking-widest sm:text-[10px] ${
                step === "review"
                  ? "text-[#542B31]"
                  : "text-[#292820]/50"
              }`}
            >
              REVIEW
            </span>
          </div>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px] lg:gap-14">
          {/* LEFT SIDE */}
          <div>
            {step === "details" ? (
              <form onSubmit={handleSubmit} className="space-y-9">
                {/* Contact Information */}
                <div className="border border-[#B89A65]/40 bg-white/40 p-5 sm:p-8">
                  <h2 className="font-serif text-2xl text-[#542B31]">
                    01. Contact Information
                  </h2>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="name"
                        className="mb-2 block text-[10px] tracking-widest text-[#292820]/70"
                      >
                        FULL NAME *
                      </label>

                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        minLength={3}
                        autoComplete="name"
                        placeholder="Enter your full name"
                        className="w-full border border-[#B89A65]/40 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#542B31]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-[10px] tracking-widest text-[#292820]/70"
                      >
                        EMAIL ADDRESS *
                      </label>

                      <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        className="w-full border border-[#B89A65]/40 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#542B31]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-[10px] tracking-widest text-[#292820]/70"
                      >
                        PHONE NUMBER *
                      </label>

                      <input
                        id="phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        autoComplete="tel"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        className="w-full border border-[#B89A65]/40 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#542B31]"
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="border border-[#B89A65]/40 bg-white/40 p-5 sm:p-8">
                  <h2 className="font-serif text-2xl text-[#542B31]">
                    02. Delivery Address
                  </h2>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="address"
                        className="mb-2 block text-[10px] tracking-widest text-[#292820]/70"
                      >
                        STREET ADDRESS *
                      </label>

                      <textarea
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        minLength={10}
                        autoComplete="street-address"
                        rows={3}
                        placeholder="House number, street, area..."
                        className="w-full resize-none border border-[#B89A65]/40 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#542B31]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="city"
                        className="mb-2 block text-[10px] tracking-widest text-[#292820]/70"
                      >
                        CITY *
                      </label>

                      <input
                        id="city"
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        minLength={2}
                        autoComplete="address-level2"
                        placeholder="City"
                        className="w-full border border-[#B89A65]/40 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#542B31]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="state"
                        className="mb-2 block text-[10px] tracking-widest text-[#292820]/70"
                      >
                        STATE *
                      </label>

                      <input
                        id="state"
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                        minLength={2}
                        autoComplete="address-level1"
                        placeholder="State"
                        className="w-full border border-[#B89A65]/40 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#542B31]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pincode"
                        className="mb-2 block text-[10px] tracking-widest text-[#292820]/70"
                      >
                        PIN CODE *
                      </label>

                      <input
                        id="pincode"
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        required
                        autoComplete="postal-code"
                        inputMode="numeric"
                        pattern="[0-9]{6}"
                        maxLength={6}
                        placeholder="6-digit PIN code"
                        className="w-full border border-[#B89A65]/40 bg-transparent px-4 py-3 text-sm outline-none focus:border-[#542B31]"
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Method */}
                <div className="border border-[#B89A65]/40 bg-white/40 p-5 sm:p-8">
                  <h2 className="font-serif text-2xl text-[#542B31]">
                    03. Delivery Method
                  </h2>

                  <div className="mt-6 border border-[#B89A65] bg-[#F7F2E9] p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-[#542B31]">
                          Standard Delivery
                        </p>

                        <p className="mt-2 text-xs text-[#292820]/60">
                          Delivery details will be confirmed after backend integration.
                        </p>
                      </div>

                      <span className="text-xs text-[#542B31]">
                        FREE*
                      </span>
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="border border-[#B89A65]/40 bg-white/40 p-5 sm:p-8">
                  <h2 className="font-serif text-2xl text-[#542B31]">
                    04. Payment Method
                  </h2>

                  <label className="mt-6 flex cursor-pointer items-start gap-4 border border-[#B89A65] bg-[#F7F2E9] p-5">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                      className="mt-1 accent-[#542B31]"
                    />

                    <span>
                      <span className="block text-sm font-medium text-[#542B31]">
                        Cash on Delivery
                      </span>

                      <span className="mt-2 block text-xs leading-5 text-[#292820]/60">
                        Demo payment selection. Actual payment processing is not enabled.
                      </span>
                    </span>
                  </label>
                </div>

                {hasStockIssue && (
                  <p className="text-sm text-[#542B31]">
                    Some products have stock issues. Please return to your
                    bag and review them.
                  </p>
                )}

                {message && (
                  <p
                    role="alert"
                    className="border border-[#B89A65]/40 bg-white/50 p-4 text-sm text-[#542B31]"
                  >
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={hasStockIssue}
                  className="w-full bg-[#542B31] px-6 py-5 text-xs tracking-[0.2em] text-white transition hover:bg-[#3D1E23] disabled:cursor-not-allowed disabled:bg-[#292820]/40"
                >
                  CONTINUE TO ORDER REVIEW →
                </button>
              </form>
            ) : (
              /* REVIEW STEP */
              <div className="space-y-7">
                <div className="border border-[#B89A65]/40 bg-white/40 p-5 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-serif text-2xl text-[#542B31]">
                      Delivery Details
                    </h2>

                    <button
                      type="button"
                      onClick={handleEditDetails}
                      className="text-[10px] tracking-widest text-[#542B31] underline underline-offset-4"
                    >
                      EDIT
                    </button>
                  </div>

                  <div className="mt-6 space-y-4 text-sm text-[#292820]/80">
                    <div>
                      <p className="text-[9px] tracking-widest text-[#B89A65]">
                        CUSTOMER NAME
                      </p>
                      <p className="mt-1">{formData.name}</p>
                    </div>

                    <div>
                      <p className="text-[9px] tracking-widest text-[#B89A65]">
                        EMAIL ADDRESS
                      </p>
                      <p className="mt-1 break-all">{formData.email}</p>
                    </div>

                    <div>
                      <p className="text-[9px] tracking-widest text-[#B89A65]">
                        PHONE NUMBER
                      </p>
                      <p className="mt-1">{formData.phone}</p>
                    </div>

                    <div>
                      <p className="text-[9px] tracking-widest text-[#B89A65]">
                        DELIVERY ADDRESS
                      </p>
                      <p className="mt-1 leading-6">
                        {formData.address}, {formData.city},{" "}
                        {formData.state} - {formData.pincode}
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] tracking-widest text-[#B89A65]">
                        PAYMENT METHOD
                      </p>
                      <p className="mt-1">
                        {paymentMethod === "cod"
                          ? "Cash on Delivery"
                          : paymentMethod}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-[#B89A65]/40 bg-white/40 p-5 sm:p-8">
                  <h2 className="font-serif text-2xl text-[#542B31]">
                    Review Your Items
                  </h2>

                  <div className="mt-6 space-y-5">
                    {cartItems.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-4"
                      >
                        <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-[#E9E1D5]">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            unoptimized
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-center">
                          <h3 className="font-serif text-lg text-[#542B31]">
                            {item.product.name}
                          </h3>

                          <p className="mt-1 text-xs text-[#292820]/60">
                            Quantity: {item.quantity}
                          </p>

                          <p className="mt-2 text-sm text-[#292820]">
                            ₹
                            {(item.product.price * item.quantity).toLocaleString(
                              "en-IN"
                            )}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {message && (
                  <p
                    role="alert"
                    className="border border-[#B89A65]/40 bg-white/50 p-4 text-sm text-[#542B31]"
                  >
                    {message}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleEditDetails}
                  className="w-full border border-[#542B31] px-6 py-4 text-xs tracking-[0.2em] text-[#542B31] transition hover:bg-[#542B31] hover:text-white"
                >
                  ← BACK TO EDIT DETAILS
                </button>

                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed bg-[#292820]/40 px-6 py-5 text-xs tracking-[0.2em] text-white"
                  title="Order placement will be enabled after backend integration"
                >
                  PLACE ORDER — COMING SOON
                </button>

                <p className="text-center text-[10px] leading-5 text-[#292820]/50">
                  DEMO CHECKOUT · NO ORDER HAS BEEN PLACED.
                </p>
              </div>
            )}
          </div>

          {/* RIGHT SIDE: ORDER SUMMARY */}
          <aside className="h-fit border border-[#B89A65]/40 bg-white/40 p-5 sm:p-7 lg:sticky lg:top-8">
            <h2 className="font-serif text-2xl text-[#542B31]">
              Your Order
            </h2>

            <div className="mt-7 space-y-5">
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4"
                >
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#E9E1D5]">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      unoptimized
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-base text-[#542B31]">
                      {item.product.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#292820]/60">
                      Quantity: {item.quantity}
                    </p>

                    <p className="mt-2 text-sm text-[#292820]">
                      ₹
                      {(item.product.price * item.quantity).toLocaleString(
                        "en-IN"
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="my-6 border-t border-[#B89A65]/40" />

            <div className="flex justify-between text-sm text-[#292820]/70">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>

            <div className="mt-4 flex justify-between text-sm text-[#292820]/70">
              <span>Shipping</span>
              <span>FREE*</span>
            </div>

            <div className="my-6 border-t border-[#B89A65]/40" />

            <div className="flex justify-between gap-3 font-medium text-[#542B31]">
              <span>Estimated Total</span>
              <span className="shrink-0">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>

            <p className="mt-5 text-[10px] leading-5 text-[#292820]/50">
              *Free shipping is illustrative demo content. Final shipping
              charges will be configured during backend integration.
            </p>

            <Link
              href="/cart"
              className="mt-6 block text-center text-[10px] tracking-widest text-[#542B31] underline underline-offset-4"
            >
              ← EDIT SHOPPING BAG
            </Link>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
