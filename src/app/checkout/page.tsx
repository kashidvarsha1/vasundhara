
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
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

type OrderApiResponse = {
  success?: boolean;
  order?: {
    order_id?: string;
    order_number?: string;
    subtotal?: number;
    shipping_charge?: number;
    total_amount?: number;
  };
  error?: string;
};

const initialFormData: CheckoutFormData = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
};

const inputClass =
  "w-full border border-[#B89A65]/40 bg-[#F7F2E9]/50 px-4 py-3.5 text-sm text-[#292820] outline-none transition placeholder:text-[#292820]/35 focus:border-[#542B31] focus:bg-white/70";

const labelClass =
  "mb-2.5 block text-[9px] tracking-[0.18em] text-[#292820]/65";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default function CheckoutPage() {
  const router = useRouter();

  const {
    cartItems,
    subtotal,
    isLoaded,
    clearCart,
  } = useCart();

  const [step, setStep] = useState<"details" | "review">("details");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "demo">("cod");
  const [formData, setFormData] =
    useState<CheckoutFormData>(initialFormData);
  const [message, setMessage] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [demoPaymentStage, setDemoPaymentStage] = useState(false);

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
      setMessage("Please enter a valid full name (at least 3 characters).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setMessage("Please enter a valid 10-digit Indian mobile number.");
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
    setDemoPaymentStage(false);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleEditDetails() {
    if (isPlacingOrder) return;

    setStep("details");
    setMessage("");
    setDemoPaymentStage(false);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handlePaymentMethodChange(method: "cod" | "demo") {
    setPaymentMethod(method);
    setDemoPaymentStage(false);
    setMessage("");
  }

  function handleDemoPaymentResult(status: "success" | "failure") {
    router.push(
      `/order-confirmation?payment=demo&status=${status}`
    );
  }

  async function handlePlaceOrder() {
    if (isPlacingOrder) return;

    if (cartItems.length === 0) {
      setMessage("Your shopping bag is empty.");
      return;
    }

    if (hasStockIssue) {
      setMessage(
        "Some products have stock issues. Please review your shopping bag."
      );
      return;
    }

    // Online demo payment is only a simulation.
    // It does not create a database order or deduct inventory.
    if (paymentMethod === "demo") {
      setDemoPaymentStage(true);
      setMessage("");
      return;
    }

    // Preview products cannot be placed as real Supabase orders.
    const hasInvalidProductId = cartItems.some(
      (item) => !UUID_REGEX.test(item.product.id)
    );

    if (hasInvalidProductId) {
      setMessage(
        "These are preview products and cannot be ordered. Please use products loaded from the live store inventory."
      );
      return;
    }

    setIsPlacingOrder(true);
    setMessage("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            state: formData.state,
            pincode: formData.pincode,
          },
          items: cartItems.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });

      const result =
        (await response.json()) as OrderApiResponse;

      if (
        !response.ok ||
        !result.success ||
        !result.order?.order_number
      ) {
        throw new Error(
          result.error ||
            "We couldn't place your order. Please try again."
        );
      }

      const orderNumber = result.order.order_number;

      // Clear the cart only after the server confirms success.
      clearCart();

      router.push(
        `/order-confirmation?order=${encodeURIComponent(orderNumber)}`
      );
    } catch (error) {
      console.error("Order placement failed:", error);

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );

      setIsPlacingOrder(false);
    }
  }

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-[#F7F2E9]">
        <Header />

        <div className="flex min-h-[50vh] items-center justify-center">
          <p className="text-[10px] tracking-[0.25em] text-[#542B31]">
            PREPARING YOUR CHECKOUT...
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
          <p className="mb-4 text-[9px] tracking-[0.25em] text-[#B89A65]">
            YOUR JOURNEY BEGINS HERE
          </p>

          <h1 className="font-serif text-3xl text-[#542B31] sm:text-4xl">
            Your bag is empty.
          </h1>

          <p className="mt-4 max-w-sm text-xs leading-6 text-[#292820]/60 sm:text-sm">
            Discover thoughtfully selected sarees and find the piece
            that speaks to you.
          </p>

          <Link
            href="/shop"
            className="mt-8 bg-[#542B31] px-8 py-4 text-[9px] tracking-[0.2em] text-white transition hover:bg-[#3D1E23]"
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

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        {/* Page Heading */}
        <div className="mb-10 text-center sm:mb-12">
          <p className="mb-3 text-[9px] tracking-[0.3em] text-[#B89A65] sm:text-[10px]">
            ALMOST YOURS
          </p>

          <h1 className="font-serif text-4xl text-[#542B31] sm:text-5xl md:text-6xl">
            Checkout
          </h1>

          <p className="mt-3 text-xs text-[#292820]/60 sm:mt-4 sm:text-sm">
            {step === "details"
              ? "A few details before your selection finds its way to you."
              : "Take a final look at your delivery details and selection."}
          </p>
        </div>

        {/* Progress */}
        <div className="mx-auto mb-10 flex max-w-sm items-center sm:mb-14">
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#542B31] text-[11px] text-white">
              1
            </span>

            <span className="text-[9px] tracking-[0.15em] text-[#542B31] sm:text-[10px]">
              DETAILS
            </span>
          </div>

          <div
            className={`mx-3 h-px flex-1 transition-colors ${
              step === "review"
                ? "bg-[#542B31]"
                : "bg-[#B89A65]/40"
            }`}
          />

          <div className="flex shrink-0 items-center gap-2.5">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] transition-colors ${
                step === "review"
                  ? "bg-[#542B31] text-white"
                  : "border border-[#B89A65]/60 text-[#292820]/50"
              }`}
            >
              2
            </span>

            <span
              className={`text-[9px] tracking-[0.15em] sm:text-[10px] ${
                step === "review"
                  ? "text-[#542B31]"
                  : "text-[#292820]/50"
              }`}
            >
              REVIEW
            </span>
          </div>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
          {/* Main Checkout Content */}
          <div className="min-w-0">
            {step === "details" ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact */}
                <section className="border border-[#B89A65]/35 bg-white/40 p-5 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="font-serif text-sm text-[#B89A65]">
                      01
                    </span>

                    <div>
                      <h2 className="font-serif text-2xl text-[#542B31]">
                        Contact Information
                      </h2>

                      <p className="mt-1 text-[10px] text-[#292820]/50">
                        Where we can reach you about your order.
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="name" className={labelClass}>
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
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className={labelClass}>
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
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelClass}>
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
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </section>

                {/* Address */}
                <section className="border border-[#B89A65]/35 bg-white/40 p-5 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="font-serif text-sm text-[#B89A65]">
                      02
                    </span>

                    <div>
                      <h2 className="font-serif text-2xl text-[#542B31]">
                        Delivery Address
                      </h2>

                      <p className="mt-1 text-[10px] text-[#292820]/50">
                        Tell us where your order should arrive.
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="address" className={labelClass}>
                        HOUSE / STREET ADDRESS *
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
                        placeholder="House number, street, area, landmark..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <div>
                      <label htmlFor="city" className={labelClass}>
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
                        placeholder="Enter city"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="state" className={labelClass}>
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
                        placeholder="Enter state"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="pincode" className={labelClass}>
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
                        className={inputClass}
                      />
                    </div>
                  </div>
                </section>

                {/* Delivery Method */}
                <section className="border border-[#B89A65]/35 bg-white/40 p-5 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="font-serif text-sm text-[#B89A65]">
                      03
                    </span>

                    <div>
                      <h2 className="font-serif text-2xl text-[#542B31]">
                        Delivery Method
                      </h2>

                      <p className="mt-1 text-[10px] text-[#292820]/50">
                        Your delivery preference.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 border border-[#B89A65]/50 bg-[#F7F2E9]/60 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-[#542B31]">
                          Standard Delivery
                        </p>

                        <p className="mt-2 max-w-sm text-[10px] leading-5 text-[#292820]/55">
                          Shipping is set to ₹0 for this portfolio demo.
                          Courier charges and delivery estimates are not
                          connected yet.
                        </p>
                      </div>

                      <span className="shrink-0 text-[9px] tracking-wider text-[#B89A65]">
                        STANDARD
                      </span>
                    </div>
                  </div>
                </section>

                {/* Payment */}
                <section className="border border-[#B89A65]/35 bg-white/40 p-5 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="font-serif text-sm text-[#B89A65]">
                      04
                    </span>

                    <div>
                      <h2 className="font-serif text-2xl text-[#542B31]">
                        Payment Method
                      </h2>

                      <p className="mt-1 text-[10px] text-[#292820]/50">
                        Select your preferred payment option.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    <label
                      className={`flex cursor-pointer items-start gap-4 border p-5 transition ${
                        paymentMethod === "cod"
                          ? "border-[#542B31]/50 bg-[#F7F2E9]/60"
                          : "border-[#B89A65]/35 hover:bg-white/60"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={() =>
                          handlePaymentMethodChange("cod")
                        }
                        className="mt-1 accent-[#542B31]"
                      />

                      <span>
                        <span className="block text-sm font-medium text-[#542B31]">
                          Cash on Delivery
                        </span>

                        <span className="mt-2 block text-[10px] leading-5 text-[#292820]/55">
                          Place a demo COD order. No online payment is
                          collected through this portfolio project.
                        </span>
                      </span>
                    </label>

                    <label
                      className={`flex cursor-pointer items-start gap-4 border p-5 transition ${
                        paymentMethod === "demo"
                          ? "border-[#542B31]/50 bg-[#F7F2E9]/60"
                          : "border-[#B89A65]/35 hover:bg-white/60"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="demo"
                        checked={paymentMethod === "demo"}
                        onChange={() =>
                          handlePaymentMethodChange("demo")
                        }
                        className="mt-1 accent-[#542B31]"
                      />

                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-[#542B31]">
                            Online Payment
                          </span>

                          <span className="border border-[#B89A65]/50 px-2 py-1 text-[8px] tracking-[0.12em] text-[#9A7744]">
                            DEMO
                          </span>
                        </span>

                        <span className="mt-2 block text-[10px] leading-5 text-[#292820]/55">
                          Explore a simulated online payment experience
                          with success and failure scenarios.
                        </span>
                      </span>
                    </label>
                  </div>

                  {paymentMethod === "demo" && (
                    <div className="mt-4 border border-[#B89A65]/30 bg-[#F7F2E9]/70 p-4">
                      <p className="text-[10px] font-medium tracking-wide text-[#542B31]">
                        PORTFOLIO PAYMENT SIMULATION
                      </p>

                      <p className="mt-2 text-[10px] leading-5 text-[#292820]/60">
                        This is not connected to Razorpay or any payment
                        gateway. No real payment will be made or collected.
                      </p>
                    </div>
                  )}
                </section>

                {hasStockIssue && (
                  <div className="border border-[#542B31]/20 bg-[#542B31]/5 p-4">
                    <p className="text-xs leading-5 text-[#542B31]">
                      Some products have stock issues. Please return to
                      your shopping bag and review them before continuing.
                    </p>

                    <Link
                      href="/cart"
                      className="mt-2 inline-block text-[10px] tracking-widest text-[#542B31] underline underline-offset-4"
                    >
                      REVIEW SHOPPING BAG →
                    </Link>
                  </div>
                )}

                {message && (
                  <p
                    role="alert"
                    className="border border-[#542B31]/20 bg-white/60 p-4 text-xs leading-5 text-[#542B31]"
                  >
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={hasStockIssue || isPlacingOrder}
                  className="w-full bg-[#542B31] px-6 py-5 text-[10px] tracking-[0.2em] text-white transition duration-300 hover:bg-[#3D1E23] disabled:cursor-not-allowed disabled:bg-[#292820]/40"
                >
                  CONTINUE TO ORDER REVIEW →
                </button>
              </form>
            ) : (
              /* Review */
              <div className="space-y-6">
                <section className="border border-[#B89A65]/35 bg-white/40 p-5 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[9px] tracking-[0.18em] text-[#B89A65]">
                        DELIVERY INFORMATION
                      </p>

                      <h2 className="mt-2 font-serif text-2xl text-[#542B31]">
                        Your Details
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={handleEditDetails}
                      disabled={isPlacingOrder}
                      className="text-[9px] tracking-[0.16em] text-[#542B31] underline underline-offset-4 transition hover:text-[#B89A65] disabled:opacity-50"
                    >
                      EDIT DETAILS
                    </button>
                  </div>

                  <div className="mt-7 grid gap-5 text-sm sm:grid-cols-2">
                    <div>
                      <p className={labelClass}>FULL NAME</p>
                      <p className="text-[#292820]">{formData.name}</p>
                    </div>

                    <div>
                      <p className={labelClass}>EMAIL ADDRESS</p>
                      <p className="break-all text-[#292820]">
                        {formData.email}
                      </p>
                    </div>

                    <div>
                      <p className={labelClass}>PHONE NUMBER</p>
                      <p className="text-[#292820]">{formData.phone}</p>
                    </div>

                    <div>
                      <p className={labelClass}>PAYMENT METHOD</p>
                      <p className="text-[#292820]">
                        {paymentMethod === "cod"
                          ? "Cash on Delivery"
                          : "Online Payment (Demo)"}
                      </p>
                    </div>

                    <div className="sm:col-span-2">
                      <p className={labelClass}>DELIVERY ADDRESS</p>
                      <p className="leading-6 text-[#292820]">
                        {formData.address}, {formData.city},{" "}
                        {formData.state} - {formData.pincode}
                      </p>
                    </div>
                  </div>
                </section>

                <section className="border border-[#B89A65]/35 bg-white/40 p-5 sm:p-8">
                  <p className="text-[9px] tracking-[0.18em] text-[#B89A65]">
                    YOUR SELECTION
                  </p>

                  <h2 className="mt-2 font-serif text-2xl text-[#542B31]">
                    Review Your Items
                  </h2>

                  <div className="mt-7 divide-y divide-[#B89A65]/25">
                    {cartItems.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-4 py-5 first:pt-0 last:pb-0"
                      >
                        <div className="relative h-28 w-20 shrink-0 overflow-hidden bg-[#E9E1D5] sm:h-32 sm:w-24">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            unoptimized
                            sizes="96px"
                            className="object-cover"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-center">
                          <p className="text-[8px] tracking-[0.15em] text-[#B89A65]">
                            {item.product.categoryName}
                          </p>

                          <h3 className="mt-2 font-serif text-lg leading-snug text-[#542B31]">
                            {item.product.name}
                          </h3>

                          <p className="mt-2 text-xs text-[#292820]/55">
                            Quantity: {item.quantity}
                          </p>

                          <p className="mt-2 text-sm text-[#542B31]">
                            ₹
                            {(
                              item.product.price * item.quantity
                            ).toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {hasStockIssue && (
                  <div className="border border-[#542B31]/20 bg-[#542B31]/5 p-4">
                    <p className="text-xs leading-5 text-[#542B31]">
                      Stock availability has changed. Please review your
                      bag before proceeding.
                    </p>

                    <Link
                      href="/cart"
                      className="mt-2 inline-block text-[10px] tracking-widest text-[#542B31] underline underline-offset-4"
                    >
                      REVIEW SHOPPING BAG →
                    </Link>
                  </div>
                )}

                {message && (
                  <p
                    role="alert"
                    className="border border-[#542B31]/20 bg-white/60 p-4 text-xs leading-5 text-[#542B31]"
                  >
                    {message}
                  </p>
                )}

                {!demoPaymentStage ? (
                  <>
                    <button
                      type="button"
                      onClick={handleEditDetails}
                      disabled={isPlacingOrder}
                      className="w-full border border-[#542B31]/60 px-6 py-4 text-[9px] tracking-[0.18em] text-[#542B31] transition hover:bg-[#542B31] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      ← BACK TO DELIVERY DETAILS
                    </button>

                    <button
                      type="button"
                      onClick={handlePlaceOrder}
                      disabled={hasStockIssue || isPlacingOrder}
                      aria-busy={isPlacingOrder}
                      className="w-full bg-[#542B31] px-6 py-5 text-[10px] tracking-[0.2em] text-white transition duration-300 hover:bg-[#3D1E23] disabled:cursor-not-allowed disabled:bg-[#292820]/40"
                    >
                      {isPlacingOrder
                        ? "PLACING YOUR ORDER..."
                        : paymentMethod === "cod"
                          ? "PLACE COD ORDER — CONFIRM PURCHASE"
                          : "CONTINUE TO DEMO PAYMENT →"}
                    </button>

                    <p className="text-center text-[9px] tracking-[0.12em] text-[#292820]/50">
                      {paymentMethod === "cod"
                        ? "COD DEMO ORDER · NO ONLINE PAYMENT IS COLLECTED."
                        : "PAYMENT SIMULATION ONLY · NO REAL TRANSACTION."}
                    </p>
                  </>
                ) : (
                  <section className="border border-[#B89A65]/40 bg-white/60 p-5 sm:p-7">
                    <p className="text-[9px] tracking-[0.2em] text-[#B89A65]">
                      ONLINE PAYMENT · DEMO MODE
                    </p>

                    <h2 className="mt-3 font-serif text-2xl text-[#542B31]">
                      Simulate Payment
                    </h2>

                    <p className="mt-3 text-xs leading-6 text-[#292820]/60">
                      Choose an outcome to preview how an online payment
                      experience may respond. These actions do not contact
                      a payment gateway or process money.
                    </p>

                    <div className="mt-6 space-y-3">
                      <button
                        type="button"
                        onClick={() =>
                          handleDemoPaymentResult("success")
                        }
                        className="w-full bg-[#542B31] px-5 py-4 text-[9px] tracking-[0.17em] text-white transition hover:bg-[#3D1E23]"
                      >
                        SIMULATE SUCCESSFUL PAYMENT →
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleDemoPaymentResult("failure")
                        }
                        className="w-full border border-[#542B31]/50 px-5 py-4 text-[9px] tracking-[0.17em] text-[#542B31] transition hover:bg-[#542B31] hover:text-white"
                      >
                        SIMULATE FAILED PAYMENT
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setDemoPaymentStage(false);
                          setMessage("");
                        }}
                        className="w-full px-5 py-3 text-[9px] tracking-[0.15em] text-[#292820]/60 transition hover:text-[#542B31]"
                      >
                        ← BACK TO PAYMENT OPTIONS
                      </button>
                    </div>

                    <p className="mt-5 border-t border-[#B89A65]/25 pt-4 text-[9px] leading-5 text-[#292820]/50">
                      DEMO ONLY · NO MONEY COLLECTED · NO ORDER CREATED ·
                      INVENTORY UNCHANGED.
                    </p>
                  </section>
                )}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <aside className="h-fit border border-[#B89A65]/40 bg-white/45 p-5 sm:p-7 lg:sticky lg:top-8">
            <p className="text-[9px] tracking-[0.22em] text-[#B89A65]">
              VASUNDHARA
            </p>

            <h2 className="mt-2 font-serif text-2xl text-[#542B31]">
              Order Summary
            </h2>

            <p className="mt-1 text-[10px] text-[#292820]/50">
              {cartItems.length}{" "}
              {cartItems.length === 1 ? "product" : "products"} ·{" "}
              {cartItems.reduce(
                (total, item) => total + item.quantity,
                0
              )}{" "}
              pieces
            </p>

            <div className="mt-7 max-h-[360px] space-y-5 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.product.id} className="flex gap-3">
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
                    <h3 className="font-serif text-base leading-snug text-[#542B31]">
                      {item.product.name}
                    </h3>

                    <p className="mt-1 text-[10px] text-[#292820]/55">
                      Qty: {item.quantity}
                    </p>

                    <p className="mt-2 text-xs text-[#292820]">
                      ₹
                      {(
                        item.product.price * item.quantity
                      ).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="my-6 border-t border-[#B89A65]/35" />

            <div className="flex justify-between gap-3 text-xs text-[#292820]/65">
              <span>Subtotal</span>
              <span className="shrink-0">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-xs text-[#292820]/65">
              <span>Shipping</span>
              <span className="text-right text-[10px]">
                ₹0 (demo)
              </span>
            </div>

            <div className="my-6 border-t border-[#B89A65]/35" />

            <div className="flex justify-between gap-3">
              <span className="text-sm font-medium text-[#542B31]">
                Estimated Total
              </span>

              <span className="shrink-0 text-base font-medium tabular-nums text-[#542B31]">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>

            <p className="mt-5 text-[9px] leading-5 text-[#292820]/50">
              Shipping is set to ₹0 for this demo. Taxes and courier
              charges are not configured.
            </p>

            <Link
              href="/cart"
              className="mt-6 block border-t border-[#B89A65]/30 pt-5 text-center text-[9px] tracking-[0.16em] text-[#542B31] transition hover:text-[#B89A65]"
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
