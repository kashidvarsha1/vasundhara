
import Link from "next/link";

const exploreLinks = [
  { label: "All Sarees", href: "/shop" },
  { label: "Banarasi", href: "/shop?category=banarasi" },
  { label: "Paithani", href: "/shop?category=paithani" },
  { label: "Organza", href: "/shop?category=organza" },
  { label: "Handloom", href: "/shop?category=handloom" },
];

const customerCareLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Shipping Information", href: "/shipping" },
  { label: "Returns & Exchanges", href: "/returns" },
  { label: "FAQs", href: "/faq" },
];

const brandLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

function FooterLinks({
  links,
}: {
  links: { label: string; href: string }[];
}) {
  return (
    <ul className="space-y-3.5 text-[13px] text-white/60 sm:space-y-4 sm:text-sm">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="group inline-flex flex-col transition-colors duration-300 hover:text-[#F7F2E9] focus-visible:text-[#F7F2E9] focus-visible:outline-none"
          >
            <span>{link.label}</span>
            <span className="mt-0.5 h-px w-0 bg-[#B89A65] transition-all duration-300 group-hover:w-full group-focus-visible:w-full" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#292820] px-5 pb-7 pt-14 text-[#F7F2E9] sm:pt-16 md:px-10 md:pb-8 md:pt-20">
      <div className="mx-auto max-w-[1440px]">

        {/* Main Footer */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-11 border-b border-white/15 pb-12 sm:gap-x-10 sm:gap-y-12 sm:pb-14 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="VASUNDHARA Home"
              className="inline-block font-serif text-[30px] tracking-[0.12em] text-[#F7F2E9] transition-colors duration-300 hover:text-[#B89A65] sm:text-4xl"
            >
              VASUNDHARA
            </Link>

            <p className="mt-4 max-w-xs text-[13px] leading-7 text-white/55 sm:mt-5 sm:text-sm">
              Celebrating the beauty of Indian textiles through
              timeless sarees and contemporary elegance.
            </p>

            <p className="mt-5 text-[9px] tracking-[0.2em] text-[#B89A65] sm:mt-6 sm:text-[10px]">
              ELEGANCE WOVEN IN EVERY THREAD.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-[10px] tracking-[0.22em] text-[#B89A65] sm:mb-6 sm:text-xs">
              EXPLORE
            </h3>

            <FooterLinks links={exploreLinks} />
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="mb-5 text-[10px] tracking-[0.22em] text-[#B89A65] sm:mb-6 sm:text-xs">
              CUSTOMER CARE
            </h3>

            <FooterLinks links={customerCareLinks} />
          </div>

          {/* Brand */}
          <div>
            <h3 className="mb-5 text-[10px] tracking-[0.22em] text-[#B89A65] sm:mb-6 sm:text-xs">
              THE BRAND
            </h3>

            <FooterLinks links={brandLinks} />
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center gap-4 pt-7 text-center sm:gap-5 md:flex-row md:justify-between md:pt-8 md:text-left">

          <p className="text-[9px] tracking-[0.12em] text-white/40 sm:text-[10px]">
            ©VASUNDHARA. ALL RIGHTS RESERVED.
          </p>

          <p className="font-serif text-lg tracking-wide text-[#B89A65]">
            Tradition, Reimagined.
          </p>

          <p className="text-[9px] tracking-[0.12em] text-white/40 sm:text-[10px]">
            A FICTIONAL PORTFOLIO PROJECT
          </p>
        </div>

      </div>
    </footer>
  );
}
