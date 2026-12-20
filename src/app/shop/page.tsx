
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductListing from "./ProductListing";

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-[#F7F2E9]">
      <Header />

      {/* Shop Hero */}
      <section className="relative overflow-hidden px-5 pb-12 pt-20 text-center md:px-10 md:pb-16 md:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-60 w-60 -translate-x-1/2 rounded-full border border-[#B89A65]/10 md:h-72 md:w-72"
        />

        <div className="relative">
          <p className="mb-6 text-[10px] font-medium tracking-[0.35em] text-[#B89A65]">
            THE VASUNDHARA COLLECTION
          </p>

          <h1 className="font-serif text-5xl leading-[1.12] text-[#542B31] md:text-7xl">
            Discover Your
            <span className="mt-2 block italic">Drape</span>
          </h1>

          <div className="mx-auto mt-8 h-px w-12 bg-[#B89A65]" />

          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#292820]/65 md:text-base">
            Explore timeless Indian sarees, celebrating
            heritage, craftsmanship and contemporary elegance.
            Find a weave that tells your story.
          </p>
        </div>
      </section>

      {/* Product Collection */}
      <section aria-label="Shop saree collection">
        <ProductListing />
      </section>

      <Footer />
    </main>
  );
}
