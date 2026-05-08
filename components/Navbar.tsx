"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

const navItems = [
  {
    label: "Properties",
    dropdown: [
      { label: "For Sale", href: "/properties?type=sale" },
      { label: "For Rent", href: "/properties?type=rent" },
      { label: "Shortlets", href: "/properties?type=shortlet" },
      { label: "New Developments", href: "/developments" },
    ],
  },
  {
    label: "Services",
    dropdown: [
      { label: "Sell Your Property", href: "/sell" },
      { label: "Property Management", href: "/contact?service=management" },
      { label: "Investment Advisory", href: "/contact?service=investment" },
      { label: "Free Valuation", href: "/contact?service=valuation" },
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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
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

  const isActive = (href?: string) =>
    href ? pathname === href || pathname.startsWith(href + "/") : false;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled
          ? "rgba(18, 18, 18, 0.97)"
          : "rgba(18, 18, 18, 0.7)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled
          ? "1px solid rgba(201, 168, 76, 0.15)"
          : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.5)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span
              className="text-2xl font-light tracking-[0.08em] text-off-white group-hover:text-gold transition-colors duration-300"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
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

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) =>
              item.dropdown ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.label)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className="flex items-center gap-1 nav-link py-2"
                    style={{
                      color:
                        activeDropdown === item.label
                          ? "#C9A84C"
                          : "rgba(237,237,234,0.8)",
                    }}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className="transition-transform duration-200"
                      style={{
                        transform:
                          activeDropdown === item.label
                            ? "rotate(180deg)"
                            : "none",
                      }}
                    />
                  </button>

                  {/* Dropdown */}
                  <div
                    className="absolute top-full left-0 min-w-[220px] z-50 overflow-hidden"
                    style={{
                      backgroundColor: "#1e1e1e",
                      border: "1px solid #2E2E2E",
                      borderTop: "2px solid #C9A84C",
                      boxShadow: "0 16px 48px rgba(0,0,0,0.7)",
                      opacity: activeDropdown === item.label ? 1 : 0,
                      transform:
                        activeDropdown === item.label
                          ? "translateY(0) scaleY(1)"
                          : "translateY(-8px) scaleY(0.95)",
                      transformOrigin: "top",
                      pointerEvents:
                        activeDropdown === item.label ? "all" : "none",
                      transition: "opacity 0.2s ease, transform 0.2s ease",
                    }}
                  >
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="block px-5 py-3.5 text-sm transition-all duration-200 border-b border-charcoal-medium/50 last:border-0"
                        style={{
                          color: isActive(sub.href)
                            ? "#C9A84C"
                            : "rgba(237,237,234,0.75)",
                          fontFamily: "var(--font-dm-sans), sans-serif",
                          letterSpacing: "0.02em",
                        }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color = "#C9A84C")
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = isActive(sub.href)
                            ? "#C9A84C"
                            : "rgba(237,237,234,0.75)")
                        }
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
                  className="nav-link py-2"
                  style={{
                    color: isActive(item.href)
                      ? "#C9A84C"
                      : "rgba(237,237,234,0.8)",
                  }}
                >
                  {item.label}
                </Link>
              )
            )}

            <Link
              href="/contact?service=valuation"
              className="btn-gold ml-4 text-xs py-2.5 px-5"
            >
              Free Valuation
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-off-white hover:text-gold transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className="lg:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: mobileOpen ? "600px" : "0",
          backgroundColor: "#161616",
          borderTop: mobileOpen ? "1px solid #2E2E2E" : "none",
        }}
      >
        <div className="px-6 py-4 space-y-1">
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.label}>
                <button
                  className="w-full flex items-center justify-between py-3 text-sm text-off-white/80 hover:text-gold transition-colors"
                  style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
                  onClick={() =>
                    setMobileExpanded(
                      mobileExpanded === item.label ? null : item.label
                    )
                  }
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    className="transition-transform duration-200"
                    style={{
                      transform:
                        mobileExpanded === item.label
                          ? "rotate(180deg)"
                          : "none",
                    }}
                  />
                </button>
                <div
                  className="overflow-hidden transition-all duration-300 pl-4"
                  style={{
                    maxHeight:
                      mobileExpanded === item.label ? "400px" : "0",
                  }}
                >
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="block py-2.5 text-sm border-l border-gold/30 pl-4 transition-colors"
                      style={{
                        color: isActive(sub.href)
                          ? "#C9A84C"
                          : "rgba(237,237,234,0.6)",
                        fontFamily: "var(--font-dm-sans), sans-serif",
                      }}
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
                className="block py-3 text-sm transition-colors"
                style={{
                  color: isActive(item.href)
                    ? "#C9A84C"
                    : "rgba(237,237,234,0.8)",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                }}
              >
                {item.label}
              </Link>
            )
          )}
          <div className="pt-4 pb-2">
            <Link
              href="/contact?service=valuation"
              className="btn-gold block text-center"
            >
              Free Valuation
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
