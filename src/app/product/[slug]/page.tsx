
import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductDetail from "./ProductDetail";

export default function ProductDetailPage() {
  return (
    <main className="bg-[#F7F2E9]">
      <Header />

      <Suspense
        fallback={
          <div className="min-h-[70vh] flex items-center justify-center">
            <p className="text-sm tracking-widest text-[#542B31]">
              LOADING COLLECTION...
            </p>
          </div>
        }
      >
        <ProductDetail/>
      </Suspense>

      <Footer />
    </main>
  );
}
