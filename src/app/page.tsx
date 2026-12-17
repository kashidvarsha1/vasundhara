
import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import Collections from "@/components/home/Collections";
import Bestsellers from "@/components/home/Bestsellers";
import BrandStory from "@/components/home/BrandStory";
import ShopByOccasion from "@/components/home/ShopByOccasion";
import NewArrivals from "@/components/home/NewArrivals";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Header />

      <Hero />
      <Collections />
      <Bestsellers />
      <BrandStory />
      <ShopByOccasion />
      <NewArrivals />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  );
}
