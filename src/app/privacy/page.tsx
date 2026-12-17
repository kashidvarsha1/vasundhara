
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const sections = [
  {
    title: "INFORMATION WE COLLECT",
    content:
      "A real VASUNDHARA store may collect customer information such as name, email address, phone number, delivery address and order details when customers use its services.",
  },
  {
    title: "HOW INFORMATION IS USED",
    content:
      "Customer information may be used to process orders, provide customer support, improve shopping experiences and communicate important updates.",
  },
  {
    title: "PAYMENT INFORMATION",
    content:
      "Payments in a real store should be handled through a secure payment provider. This portfolio demonstration does not process real payments or collect actual payment details.",
  },
  {
    title: "DATA SECURITY",
    content:
      "A production website should use appropriate technical and organizational safeguards to protect customer information against unauthorized access, misuse or disclosure.",
  },
  {
    title: "COOKIES",
    content:
      "A production website may use cookies or similar technologies to maintain sessions, remember preferences and understand website usage.",
  },
  {
    title: "CONTACT",
    content:
      "For questions about this demonstration website, you can visit the Contact Us page.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="bg-[#F7F2E9]">
      <Header />

      <section className="px-5 py-20 text-center md:px-10 md:py-28">
        <p className="mb-5 text-[10px] tracking-[0.3em] text-[#B89A65]">
          YOUR PRIVACY MATTERS
        </p>

        <h1 className="font-serif text-5xl text-[#542B31] md:text-7xl">
          Privacy Policy
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#292820]/70">
          Transparency and trust are important parts of a
          thoughtful digital shopping experience.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-24 md:px-10">
        <div className="mb-10 border-l-2 border-[#B89A65] bg-[#E9E1D5] px-6 py-6">
          <p className="text-sm leading-8 text-[#292820]/75">
            <strong>Portfolio demonstration:</strong> VASUNDHARA
            is a fictional brand. This page is illustrative sample
            content, not an operative privacy policy. No real
            customer transactions are currently processed.
          </p>
        </div>

        <div className="border-y border-[#B89A65]/40">
          {sections.map((section, index) => (
            <article
              key={section.title}
              className="grid gap-4 border-b border-[#B89A65]/30 py-9 last:border-b-0 md:grid-cols-[220px_1fr] md:gap-10"
            >
              <div className="flex items-start gap-4">
                <span className="font-serif text-xl text-[#B89A65]">
                  0{index + 1}
                </span>

                <h2 className="pt-1 text-[10px] tracking-[0.18em] text-[#542B31]">
                  {section.title}
                </h2>
              </div>

              <p className="text-sm leading-8 text-[#292820]/70">
                {section.content}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-[10px] leading-6 text-[#292820]/50">
          This sample policy is not legal advice and must be
          replaced with a reviewed policy before any real
          commercial launch.
        </p>
      </section>

      <Footer />
    </main>
  );
}
