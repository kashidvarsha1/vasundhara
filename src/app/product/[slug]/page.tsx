
import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductDetail from "./ProductDetail";

export default function ProductDetailPage() {
  return (
    <main className="bg-[#F7F2E9]">
      <Suspense
        fallback={
          <header className="h-20 bg-[#F7F2E9]" />
        }
      >
        <Header />
      </Suspense>

      <Suspense
        fallback={
          <div className="flex min-h-[70vh] items-center justify-center">
            <p className="text-sm tracking-widest text-[#542B31]">
              LOADING COLLECTION...
            </p>
          </div>
        }
      >
        <ProductDetail />
      </Suspense>

      <Footer />
    </main>
  );
}
