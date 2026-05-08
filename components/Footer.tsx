import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const footerLinks = {
  Properties: [
    { label: "For Sale", href: "/properties?type=sale" },
    { label: "For Rent", href: "/properties?type=rent" },
    { label: "Shortlets", href: "/properties?type=shortlet" },
    { label: "New Developments", href: "/developments" },
  ],
  Services: [
    { label: "Sell Your Property", href: "/sell" },
    { label: "Property Management", href: "/contact?service=management" },
    { label: "Investment Advisory", href: "/contact?service=investment" },
    { label: "Free Valuation", href: "/contact?service=valuation" },
  ],
  Resources: [
    { label: "Area Guides", href: "/area-guides" },
    { label: "Mortgage Calculator", href: "/resources/mortgage-calculator" },
    { label: "About Us", href: "/about" },
    { label: "FAQs", href: "/about#faqs" },
  ],
};

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#111111",
        borderTop: "1px solid #2E2E2E",
      }}
    >
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex flex-col leading-none mb-6">
              <span
                className="text-3xl font-light tracking-[0.08em] text-off-white"
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                }}
              >
                FRED
              </span>
              <span
                className="text-[0.55rem] tracking-[0.35em] uppercase"
                style={{ color: "#C9A84C" }}
              >
                REALTORS
              </span>
            </Link>
            <p
              className="text-sm leading-relaxed mb-8"
              style={{
                color: "rgba(237,237,234,0.55)",
                fontFamily: "var(--font-dm-sans), sans-serif",
                maxWidth: "320px",
              }}
            >
              Lagos's trusted real estate agency. We help individuals and
              businesses buy, sell, rent and invest in property across the most
              sought-after areas of Lagos.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              {[
                {
                  icon: <Phone size={14} />,
                  text: "+234 808 070 0078",
                  href: "tel:+2348080700078",
                },
                {
                  icon: <Mail size={14} />,
                  text: "fredrealtors@gmail.com",
                  href: "mailto:fredrealtors@gmail.com",
                },
                {
                  icon: <MapPin size={14} />,
                  text: "14 Admiralty Way, Lekki Phase 1, Lagos",
                  href: "https://maps.google.com",
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="flex items-start gap-3 text-sm transition-colors duration-200 group"
                  style={{
                    color: "rgba(237,237,234,0.55)",
                    fontFamily: "var(--font-dm-sans), sans-serif",
                  }}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  <span
                    className="mt-0.5 shrink-0 transition-colors duration-200 group-hover:text-gold"
                    style={{ color: "#C9A84C" }}
                  >
                    {item.icon}
                  </span>
                  <span className="group-hover:text-off-white transition-colors duration-200">
                    {item.text}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          <div className="lg:col-span-7 lg:col-start-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3
                  className="text-xs tracking-[0.2em] uppercase mb-5"
                  style={{
                    color: "#C9A84C",
                    fontFamily: "var(--font-dm-sans), sans-serif",
                  }}
                >
                  {category}
                </h3>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm transition-colors duration-200 hover:text-gold"
                        style={{
                          color: "rgba(237,237,234,0.55)",
                          fontFamily: "var(--font-dm-sans), sans-serif",
                        }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* WhatsApp CTA bar */}
        <div
          className="mt-12 p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{
            backgroundColor: "#1A1A1A",
            border: "1px solid #2E2E2E",
          }}
        >
          <p
            className="text-sm"
            style={{
              color: "rgba(237,237,234,0.7)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            Speak to an agent now. We respond within minutes.
          </p>
          <a
            href="https://wa.me/2348080700078"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 btn-gold text-xs py-2.5 px-5"
          >
            <MessageCircle size={15} />
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "#2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between gap-3">
          <p
            className="text-xs"
            style={{
              color: "rgba(237,237,234,0.35)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            &copy; {new Date().getFullYear()} Fred Realtors. All rights
            reserved.
          </p>
          <div
            className="flex gap-6 text-xs"
            style={{
              color: "rgba(237,237,234,0.35)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            <span>RC: 1234567</span>
            <span>Licensed by LASREDA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
