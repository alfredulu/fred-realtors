"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "Properties",
    dropdown: [
      { label: "For Sale", href: "/properties?type=sale" },
      { label: "For Rent", href: "/rent" },
      { label: "Shortlets", href: "/shortlets" },
      { label: "New Developments", href: "/developments" },
    ],
  },
  {
    label: "Services",
    dropdown: [
      { label: "Sell Your Property", href: "/sell" },
      { label: "Property Management", href: "/services/management" },
      { label: "Investment Advisory", href: "/services/investment" },
      { label: "Free Valuation", href: "/services/valuation" },
    ],
  },
  {
    label: "Resources",
    dropdown: [
      { label: "Area Guides", href: "/area-guides" },
      { label: "Mortgage Calculator", href: "/resources/mortgage-calculator" },
      { label: "FAQs", href: "/about#faqs" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Social icons for mobile menu
const mobileSocials = [
  { label: "Instagram", href: "#", icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={16} height={16}><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" /></svg> },
  { label: "Facebook", href: "#", icon: <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg> },
  { label: "X", href: "#", icon: <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg> },
  { label: "LinkedIn", href: "#", icon: <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg> },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [topBarVisible, setTopBarVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setTopBarVisible(y < 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  const isActive = (href?: string) => {
    if (!href) return false;
    const path = href.split("?")[0];
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(path + "/");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar */}
      <div
        className="overflow-hidden transition-all duration-300"
        style={{
          maxHeight: topBarVisible ? "40px" : "0",
          backgroundColor: "#0E0E0E",
          borderBottom: "1px solid rgba(201,168,76,0.12)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-between">
          <span
            className="text-[0.65rem] tracking-[0.15em] uppercase hidden sm:block"
            style={{ color: "rgba(237,237,234,0.4)", fontFamily: "var(--font-dm-sans), sans-serif" }}
          >
            Lagos No.1 Luxury Real Estate Company
          </span>
          <div className="flex items-center gap-5 ml-auto">
            <a
              href="tel:+2348080700078"
              className="flex items-center gap-1.5 text-[0.65rem] transition-colors duration-200 hover:text-gold"
              style={{ color: "rgba(237,237,234,0.45)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              <Phone size={11} style={{ color: "#C9A84C" }} />
              +234 808 070 0078
            </a>
            <a
              href="mailto:alfredulu3328@gmail.com"
              className="items-center gap-1.5 text-[0.65rem] transition-colors duration-200 hover:text-gold hidden md:flex"
              style={{ color: "rgba(237,237,234,0.45)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              <Mail size={11} style={{ color: "#C9A84C" }} />
              alfredulu3328@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Main nav bar */}
      <div
        className="transition-all duration-500"
        style={{
          backgroundColor: scrolled ? "rgba(14,14,14,0.97)" : "rgba(14,14,14,0.75)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "1px solid rgba(255,255,255,0.04)",
          boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.6)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex flex-col leading-none group shrink-0">
              <span
                className="text-[1.6rem] font-light tracking-[0.1em] transition-colors duration-300 group-hover:text-gold"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#EDEDEA" }}
              >
                FRED
              </span>
              <span
                className="text-[0.48rem] tracking-[0.38em] uppercase"
                style={{ color: "#C9A84C" }}
              >
                REALTORS
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-7">
              {navItems.map((item) =>
                item.dropdown ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      className="flex items-center gap-1 py-2 text-sm transition-colors duration-200 relative"
                      style={{
                        color: activeDropdown === item.label ? "#C9A84C" : "rgba(237,237,234,0.78)",
                        fontFamily: "var(--font-dm-sans), sans-serif",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {item.label}
                      <ChevronDown
                        size={13}
                        className="transition-transform duration-200"
                        style={{ transform: activeDropdown === item.label ? "rotate(180deg)" : "none" }}
                      />
                    </button>

                    {/* Dropdown */}
                    <div
                      className="absolute top-full left-0 min-w-[210px] z-50"
                      style={{
                        backgroundColor: "#141414",
                        border: "1px solid #2A2A2A",
                        borderTop: "2px solid #C9A84C",
                        boxShadow: "0 20px 60px rgba(0,0,0,0.8)",
                        opacity: activeDropdown === item.label ? 1 : 0,
                        transform: activeDropdown === item.label ? "translateY(0)" : "translateY(-6px)",
                        pointerEvents: activeDropdown === item.label ? "all" : "none",
                        transition: "opacity 0.18s ease, transform 0.18s ease",
                      }}
                    >
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-5 py-3 text-sm border-b transition-all duration-150 last:border-0"
                          style={{
                            color: isActive(sub.href) ? "#C9A84C" : "rgba(237,237,234,0.7)",
                            fontFamily: "var(--font-dm-sans), sans-serif",
                            borderColor: "#222",
                            letterSpacing: "0.02em",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = isActive(sub.href) ? "#C9A84C" : "rgba(237,237,234,0.7)")}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href!}
                    className="py-2 text-sm transition-colors duration-200 relative group"
                    style={{
                      color: isActive(item.href) ? "#C9A84C" : "rgba(237,237,234,0.78)",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {item.label}
                    {/* Gold underline for active */}
                    <span
                      className="absolute bottom-0 left-0 right-0 h-px transition-all duration-200"
                      style={{
                        backgroundColor: "#C9A84C",
                        transform: isActive(item.href) ? "scaleX(1)" : "scaleX(0)",
                        transformOrigin: "left",
                      }}
                    />
                  </Link>
                )
              )}

              <Link
                href="/services/valuation"
                className="btn-gold ml-2 text-[0.7rem] py-2 px-5"
              >
                Free Valuation
              </Link>
            </nav>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 transition-colors duration-200"
              style={{ color: mobileOpen ? "#C9A84C" : "rgba(237,237,234,0.8)" }}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className="lg:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: mobileOpen ? "700px" : "0",
          backgroundColor: "#101010",
          borderBottom: mobileOpen ? "1px solid #2A2A2A" : "none",
        }}
      >
        <div className="px-6 py-4 space-y-0.5">
          {/* Home link first in mobile */}
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.label}>
                <button
                  className="w-full flex items-center justify-between py-3 text-sm transition-colors duration-200"
                  style={{
                    color: "rgba(237,237,234,0.78)",
                    fontFamily: "var(--font-dm-sans), sans-serif",
                    borderBottom: "1px solid #1E1E1E",
                  }}
                  onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className="transition-transform duration-200"
                    style={{ transform: mobileExpanded === item.label ? "rotate(180deg)" : "none", color: "#C9A84C" }}
                  />
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: mobileExpanded === item.label ? "320px" : "0" }}
                >
                  <div className="pl-4 py-1 space-y-0.5">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block py-2 text-sm border-l-2 pl-4 transition-colors duration-200"
                        style={{
                          color: isActive(sub.href) ? "#C9A84C" : "rgba(237,237,234,0.55)",
                          fontFamily: "var(--font-dm-sans), sans-serif",
                          borderColor: isActive(sub.href) ? "#C9A84C" : "#2A2A2A",
                        }}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href!}
                className="block py-3 text-sm transition-colors duration-200"
                style={{
                  color: isActive(item.href) ? "#C9A84C" : "rgba(237,237,234,0.78)",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  borderBottom: "1px solid #1E1E1E",
                }}
              >
                {item.label}
              </Link>
            )
          )}

          {/* Valuation CTA */}
          <div className="pt-4 pb-1">
            <Link href="/services/valuation" className="btn-gold block text-center">
              Free Valuation
            </Link>
          </div>

          {/* Social icons in mobile menu */}
          <div className="flex items-center gap-3 pt-4 pb-2">
            {mobileSocials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-8 h-8 flex items-center justify-center transition-all duration-200"
                style={{
                  backgroundColor: "#1A1A1A",
                  border: "1px solid #2A2A2A",
                  color: "rgba(237,237,234,0.4)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#C9A84C";
                  e.currentTarget.style.borderColor = "#C9A84C";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "rgba(237,237,234,0.4)";
                  e.currentTarget.style.borderColor = "#2A2A2A";
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
