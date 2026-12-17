
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import ShopNowButton from "@/components/ui/ShopNowButton";

const philosophy = [
  {
    number: "01",
    title: "Honouring Heritage",
    description:
      "Inspired by India's diverse textile traditions, cultural stories and timeless draping styles.",
  },
  {
    number: "02",
    title: "Timeless Design",
    description:
      "Bringing together classic Indian aesthetics and contemporary design sensibilities.",
  },
  {
    number: "03",
    title: "Everyday Elegance",
    description:
      "Celebrating sarees as versatile expressions of personal style, for everyday moments and special occasions.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#F7F2E9] text-[#292820]">
      <Header />

      {/* Hero */}
      <section className="px-5 py-20 text-center md:px-10 md:py-28">
        <p className="mb-5 text-[10px] tracking-[0.35em] text-[#B89A65]">
          THE STORY OF VASUNDHARA
        </p>

        <h1 className="font-serif text-5xl leading-tight text-[#542B31] md:text-7xl">
          Rooted in Heritage,
          <br />
          Woven for Today.
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#292820]/65">
          We celebrate the timeless beauty of Indian sarees through a
          thoughtful blend of traditional textile inspiration and
          contemporary elegance.
        </p>
      </section>

      {/* Brand Story */}
      <section className="grid md:grid-cols-2">
        <div className="relative min-h-[420px] md:min-h-[650px]">
          <Image
            src="https://naarangicrafts.store/cdn/shop/files/naarangi_hero_saree.jpg?v=1775494305&width=3840"
            alt="Traditional Indian saree displayed in an elegant setting"
            fill
            unoptimized
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col justify-center px-7 py-16 md:px-16 lg:px-24">
          <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
            OUR STORY
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#542B31] md:text-5xl">
            More Than a Saree.
            <br />
            A Living Tradition.
          </h2>

          <div className="mt-7 space-y-5 text-sm leading-8 text-[#292820]/70">
            <p>
              A saree is more than six yards of fabric. It carries stories,
              memories, artistry and generations of Indian heritage.
            </p>

            <p>
              VASUNDHARA is a fictional fashion brand concept created
              from an appreciation for India's timeless textile
              traditions. It brings together the richness of traditional
              Indian drapes and the simplicity of modern styling.
            </p>

            <p>
              From the intricate beauty of Banarasi to the graceful charm
              of Paithani, the concept celebrates the individuality and
              diversity of Indian sarees.
            </p>
          </div>

          <div className="mt-9">
            <ShopNowButton
              href="/shop"
              label="EXPLORE OUR COLLECTION"
            />
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-5 py-20 text-center md:px-10 md:py-28">
        <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
          WHAT WE BELIEVE IN
        </p>

        <h2 className="font-serif text-4xl text-[#542B31] md:text-6xl">
          Our Philosophy
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#292820]/65">
          Thoughtful design, timeless beauty and an appreciation for
          the artistry and stories behind Indian textiles.
        </p>

        <div className="mx-auto mt-16 grid max-w-[1200px] gap-12 md:grid-cols-3">
          {philosophy.map((item) => (
            <div
              key={item.number}
              className="border-t border-[#B89A65]/50 pt-7"
            >
              <p className="font-serif text-3xl text-[#B89A65]">
                {item.number}
              </p>

              <h3 className="mt-5 font-serif text-2xl text-[#542B31]">
                {item.title}
              </h3>

              <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#292820]/65">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Banner */}
      <section className="bg-[#542B31] px-5 py-20 text-center text-[#F7F2E9] md:py-28">
        <p className="mb-4 text-[10px] tracking-[0.3em] text-[#B89A65]">
          VASUNDHARA
        </p>

        <h2 className="font-serif text-4xl leading-tight md:text-6xl">
          Elegance Woven
          <br />
          in Every Thread.
        </h2>

        <div className="mt-9 flex justify-center">
          <ShopNowButton
            href="/shop"
            label="DISCOVER THE COLLECTION"
            className="border border-[#B89A65]"
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
