
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductListing from "./ProductListing";

export default function ShopPage() {
  return (
    <main className="bg-[#F7F2E9]">
      <Header />

      <section className="px-5 py-16 text-center md:px-10 md:py-20">
        <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
          THE VASUNDHARA COLLECTION
        </p>

        <h1 className="font-serif text-5xl text-[#542B31] md:text-7xl">
          Discover Your Drape
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#292820]/70">
          Explore timeless Indian sarees, celebrating heritage,
          craftsmanship and contemporary elegance.
        </p>
      </section>

      <ProductListing />

      <Footer />
    </main>
  );
}
