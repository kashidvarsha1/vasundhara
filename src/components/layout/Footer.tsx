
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
    <ul className="space-y-4 text-sm text-white/65">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="inline-block transition-colors duration-300 hover:text-[#B89A65] focus-visible:text-[#B89A65] focus-visible:outline-none"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#292820] px-5 pb-8 pt-16 text-[#F7F2E9] md:px-10 md:pt-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 border-b border-white/15 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="VASUNDHARA Home"
              className="inline-block font-serif text-4xl tracking-[0.12em] text-[#F7F2E9] transition-colors hover:text-[#B89A65]"
            >
              VASUNDHARA
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
              Celebrating the beauty of Indian textiles through
              timeless sarees and contemporary elegance.
            </p>

            <p className="mt-6 text-[10px] tracking-[0.2em] text-[#B89A65]">
              ELEGANCE WOVEN IN EVERY THREAD.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-6 text-xs tracking-[0.2em] text-[#B89A65]">
              EXPLORE
            </h3>

            <FooterLinks links={exploreLinks} />
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="mb-6 text-xs tracking-[0.2em] text-[#B89A65]">
              CUSTOMER CARE
            </h3>

            <FooterLinks links={customerCareLinks} />
          </div>

          {/* Brand */}
          <div>
            <h3 className="mb-6 text-xs tracking-[0.2em] text-[#B89A65]">
              THE BRAND
            </h3>

            <FooterLinks links={brandLinks} />
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-[10px] tracking-wider text-white/45">
            © VASUNDHARA. ALL RIGHTS RESERVED.
          </p>

          <p className="font-serif text-lg text-[#B89A65]">
            Tradition, Reimagined.
          </p>

          <p className="text-[10px] tracking-wider text-white/45">
            A FICTIONAL PORTFOLIO PROJECT
          </p>
        </div>
      </div>
    </footer>
  );
}
