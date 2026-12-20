
import type { ReactNode } from "react";
import Link from "next/link";

const exploreLinks = [
  { label: "All Sarees", href: "/shop" },
  { label: "New Arrivals", href: "/shop?sort=newest" },
  { label: "Banarasi", href: "/shop?category=banarasi" },
  { label: "Paithani", href: "/shop?category=paithani" },
  { label: "Organza", href: "/shop?category=organza" },
  { label: "Handloom", href: "/shop?category=handloom" },
];

const customerCareLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Shipping Information", href: "/shipping" },
  { label: "Returns & Exchanges", href: "/returns" },
  { label: "Frequently Asked Questions", href: "/faq" },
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
    <ul className="space-y-3 sm:space-y-3.5">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="group inline-flex min-h-8 items-center text-[12px] text-white/60 transition-colors duration-300 hover:text-[#F7F2E9] focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65] sm:text-[13px]"
          >
            <span className="relative">
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#B89A65] transition-all duration-300 group-hover:w-full group-focus-visible:w-full" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 text-[10px] font-medium tracking-[0.22em] text-[#B89A65] sm:mb-6 sm:text-[11px]">
      {children}
    </h2>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#292820] px-5 pb-7 pt-14 text-[#F7F2E9] sm:px-8 sm:pt-16 md:px-10 md:pb-8 md:pt-20">
      <div className="mx-auto max-w-[1440px]">
        {/* Main Footer */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-11 border-b border-white/15 pb-12 sm:gap-x-10 sm:gap-y-12 sm:pb-14 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="VASUNDHARA home"
              className="inline-block font-serif text-[28px] tracking-[0.11em] text-[#F7F2E9] transition-colors duration-300 hover:text-[#B89A65] focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89A65] sm:text-[34px]"
            >
              VASUNDHARA
            </Link>

            <p className="mt-4 max-w-[310px] text-[12px] leading-7 text-white/55 sm:mt-5 sm:text-[13px]">
              Celebrating the beauty of Indian textiles through
              timeless sarees, traditional craftsmanship and
              contemporary elegance.
            </p>

            <p className="mt-5 text-[9px] font-medium leading-5 tracking-[0.18em] text-[#B89A65] sm:mt-6 sm:text-[10px]">
              ROOTED IN INDIA.
              <br />
              COMPOSED FOR THE WORLD.
            </p>
          </div>

          {/* Explore */}
          <div>
            <FooterHeading>EXPLORE</FooterHeading>
            <FooterLinks links={exploreLinks} />
          </div>

          {/* Customer Care */}
          <div>
            <FooterHeading>CUSTOMER CARE</FooterHeading>
            <FooterLinks links={customerCareLinks} />
          </div>

          {/* Brand */}
          <div>
            <FooterHeading>THE BRAND</FooterHeading>
            <FooterLinks links={brandLinks} />
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center gap-4 pt-7 text-center sm:gap-5 md:flex-row md:justify-between md:pt-8 md:text-left">
          <p className="text-[9px] tracking-[0.10em] text-white/40 sm:text-[10px]">
            © 2026 VASUNDHARA. ALL RIGHTS RESERVED.
          </p>

          <p className="font-serif text-lg tracking-wide text-[#B89A65]">
            Tradition, Reimagined.
          </p>

          <p className="text-[9px] tracking-[0.10em] text-white/40 sm:text-[10px]">
            A FICTIONAL PORTFOLIO PROJECT
          </p>
        </div>
      </div>
    </footer>
  );
}
