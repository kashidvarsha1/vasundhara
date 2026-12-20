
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
    <main className="min-h-screen bg-[#F7F2E9]">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-16 pt-24 text-center md:px-10 md:pb-24 md:pt-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-8 h-64 w-64 -translate-x-1/2 rounded-full border border-[#B89A65]/10 md:h-80 md:w-80"
        />

        <div className="relative">
          <p className="mb-6 text-[10px] font-medium tracking-[0.35em] text-[#B89A65]">
            TRANSPARENCY & TRUST
          </p>

          <h1 className="font-serif text-5xl leading-tight text-[#542B31] md:text-7xl">
            Privacy
            <span className="mt-1 block italic">Policy</span>
          </h1>

          <div className="mx-auto mt-8 h-px w-12 bg-[#B89A65]" />

          <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-[#292820]/65 md:text-base">
            Your trust matters. Discover how a thoughtful
            shopping experience should respect and protect
            personal information.
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="mx-auto max-w-4xl px-5 pb-24 md:px-10">
        {/* Demo Disclosure */}
        <div className="relative mb-12 overflow-hidden border border-[#B89A65]/35 bg-[#E9E1D5]/70 px-6 py-7 md:px-9 md:py-8">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-0 w-[3px] bg-[#B89A65]"
          />

          <p className="mb-3 text-[10px] font-semibold tracking-[0.25em] text-[#542B31]">
            IMPORTANT NOTICE
          </p>

          <p className="text-sm leading-8 text-[#292820]/75">
            <strong className="font-semibold text-[#542B31]">
              Portfolio demonstration:
            </strong>{" "}
            VASUNDHARA is a fictional brand. This page is
            illustrative sample content, not an operative
            privacy policy. No real customer transactions
            are currently processed.
          </p>
        </div>

        {/* Section Heading */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.25em] text-[#B89A65]">
              YOUR INFORMATION
            </p>

            <h2 className="font-serif text-3xl text-[#542B31] md:text-4xl">
              Our Privacy Principles
            </h2>
          </div>

          <span className="text-[10px] tracking-[0.15em] text-[#292820]/45">
            {String(sections.length).padStart(2, "0")} SECTIONS
          </span>
        </div>

        {/* Policy Sections */}
        <div className="border-y border-[#B89A65]/40">
          {sections.map((section, index) => (
            <article
              key={section.title}
              className="grid gap-4 border-b border-[#B89A65]/30 py-8 last:border-b-0 md:grid-cols-[220px_1fr] md:gap-10 md:py-10"
            >
              <div className="flex items-start gap-4">
                <span className="font-serif text-2xl text-[#B89A65]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="pt-2 text-[10px] font-medium leading-5 tracking-[0.18em] text-[#542B31]">
                  {section.title}
                </h3>
              </div>

              <p className="max-w-2xl text-sm leading-8 text-[#292820]/70">
                {section.content}
              </p>
            </article>
          ))}
        </div>

        {/* Legal Disclaimer */}
        <div className="mx-auto mt-12 max-w-2xl text-center">
          <div className="mx-auto mb-5 h-px w-10 bg-[#B89A65]" />

          <p className="text-[10px] leading-7 tracking-wide text-[#292820]/50">
            This sample policy is not legal advice and must be
            replaced with a reviewed policy before any real
            commercial launch.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
