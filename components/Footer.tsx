"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "All Properties", href: "/properties" },
  { label: "New Developments", href: "/developments" },
  { label: "Sell Your Property", href: "/sell" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const propertyLinks = [
  { label: "For Sale", href: "/properties?type=sale" },
  { label: "For Rent", href: "/rent" },
  { label: "Shortlets", href: "/shortlets" },
  { label: "Commercial", href: "/properties?type=commercial" },
  { label: "New Developments", href: "/developments" },
];

const serviceLinks = [
  { label: "Property Management", href: "/services/management" },
  { label: "Investment Advisory", href: "/services/investment" },
  { label: "Free Valuation", href: "/services/valuation" },
  { label: "Area Guides", href: "/area-guides" },
  { label: "Mortgage Calculator", href: "/resources/mortgage-calculator" },
];

// Inline SVG social icons — Lucide doesn't carry brand icons
const socials = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={18} height={18}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
        <polygon fill="#111" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/2348080700078",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    ),
    external: true,
  },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0E0E0E", borderTop: "1px solid #2A2A2A" }}>
      {/* Main body */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12 lg:pt-20 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Brand + contact col */}
          <div className="lg:col-span-4">
            {/* Logo */}
            <Link href="/" className="inline-flex flex-col leading-none mb-4">
              <span
                className="text-3xl font-light tracking-[0.08em]"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#EDEDEA" }}
              >
                FRED
              </span>
              <span
                className="text-[0.5rem] tracking-[0.38em] uppercase"
                style={{ color: "#C9A84C" }}
              >
                REALTORS
              </span>
            </Link>

            <p
              className="text-sm leading-relaxed mb-8"
              style={{ color: "rgba(237,237,234,0.48)", fontFamily: "var(--font-dm-sans), sans-serif", maxWidth: "300px" }}
            >
              Lagos-based real estate company helping buyers, sellers and investors find the right property.
            </p>

            {/* Contact details */}
            <div className="space-y-3.5 mb-8">
              {[
                { icon: <Phone size={13} />, text: "+234 808 070 0078", href: "tel:+2348080700078" },
                { icon: <Mail size={13} />, text: "alfredulu3328@gmail.com", href: "mailto:alfredulu3328@gmail.com" },
                { icon: <MapPin size={13} />, text: "14 Admiralty Way, Lekki Phase 1, Lagos", href: "#" },
                { icon: <Clock size={13} />, text: "Mon – Sat: 8am – 7pm", href: undefined },
              ].map((item, i) => (
                item.href ? (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-start gap-3 text-xs group"
                    style={{ color: "rgba(237,237,234,0.48)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    <span className="mt-0.5 shrink-0" style={{ color: "#C9A84C" }}>{item.icon}</span>
                    <span className="group-hover:text-off-white transition-colors duration-200">{item.text}</span>
                  </a>
                ) : (
                  <div
                    key={i}
                    className="flex items-start gap-3 text-xs"
                    style={{ color: "rgba(237,237,234,0.48)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    <span className="mt-0.5 shrink-0" style={{ color: "#C9A84C" }}>{item.icon}</span>
                    <span>{item.text}</span>
                  </div>
                )
              ))}
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3 flex-wrap">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target={s.external ? "_blank" : undefined}
                  rel={s.external ? "noopener noreferrer" : undefined}
                  className="w-9 h-9 flex items-center justify-center transition-all duration-200 group"
                  style={{
                    backgroundColor: "#1E1E1E",
                    border: "1px solid #2E2E2E",
                    color: "rgba(237,237,234,0.45)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#C9A84C";
                    e.currentTarget.style.color = "#C9A84C";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#2E2E2E";
                    e.currentTarget.style.color = "rgba(237,237,234,0.45)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Quick Links */}
            <div>
              <h3
                className="text-[0.65rem] tracking-[0.22em] uppercase mb-5"
                style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {quickLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-xs transition-colors duration-200 hover:text-gold"
                      style={{ color: "rgba(237,237,234,0.48)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Properties */}
            <div>
              <h3
                className="text-[0.65rem] tracking-[0.22em] uppercase mb-5"
                style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                Properties
              </h3>
              <ul className="space-y-2.5">
                {propertyLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-xs transition-colors duration-200 hover:text-gold"
                      style={{ color: "rgba(237,237,234,0.48)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3
                className="text-[0.65rem] tracking-[0.22em] uppercase mb-5"
                style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                Services
              </h3>
              <ul className="space-y-2.5">
                {serviceLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-xs transition-colors duration-200 hover:text-gold"
                      style={{ color: "rgba(237,237,234,0.48)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h3
                className="text-[0.65rem] tracking-[0.22em] uppercase mb-5"
                style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                Contact Us
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="tel:+2348080700078"
                    className="text-xs transition-colors duration-200 hover:text-gold"
                    style={{ color: "rgba(237,237,234,0.48)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    +234 808 070 0078
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:alfredulu3328@gmail.com"
                    className="text-xs transition-colors duration-200 hover:text-gold block"
                    style={{ color: "rgba(237,237,234,0.48)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    alfredulu3328@gmail.com
                  </a>
                </li>
                <li>
                  <p
                    className="text-xs"
                    style={{ color: "rgba(237,237,234,0.48)", fontFamily: "var(--font-dm-sans), sans-serif", lineHeight: 1.6 }}
                  >
                    14 Admiralty Way,<br />Lekki Phase 1, Lagos
                  </p>
                </li>
                <li>
                  <p
                    className="text-xs"
                    style={{ color: "rgba(237,237,234,0.35)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    Mon – Sat: 8am – 7pm
                  </p>
                </li>
                <li className="pt-2">
                  <a
                    href="https://wa.me/2348080700078"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs px-3 py-2 transition-all duration-200"
                    style={{
                      backgroundColor: "rgba(201,168,76,0.1)",
                      border: "1px solid rgba(201,168,76,0.3)",
                      color: "#C9A84C",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = "rgba(201,168,76,0.18)";
                      e.currentTarget.style.borderColor = "#C9A84C";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = "rgba(201,168,76,0.1)";
                      e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)";
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" width={11} height={11}>
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                    </svg>
                    WhatsApp Us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div style={{ height: "1px", backgroundColor: "rgba(201,168,76,0.25)" }} />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p
          className="text-[0.7rem]"
          style={{ color: "rgba(237,237,234,0.28)", fontFamily: "var(--font-dm-sans), sans-serif" }}
        >
          &copy; 2026 Fred Realtors. All rights reserved. &nbsp;|&nbsp; RC: 1234567 &nbsp;|&nbsp; Licensed by LASREDA
        </p>
        <a
          href="https://alfredulu-com.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[0.7rem] transition-colors duration-200 hover:text-gold"
          style={{ color: "rgba(237,237,234,0.28)", fontFamily: "var(--font-dm-sans), sans-serif" }}
        >
          Built by Alfred Ulu
        </a>
      </div>
    </footer>
  );
}
