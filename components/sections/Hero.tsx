"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [searchType, setSearchType] = useState("sale");
  const [searchArea, setSearchArea] = useState("");
  const [searchBeds, setSearchBeds] = useState("");
  const [searchPrice, setSearchPrice] = useState("");
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchType) params.set("type", searchType);
    if (searchArea) params.set("area", searchArea);
    if (searchBeds) params.set("beds", searchBeds);
    if (searchPrice) params.set("maxPrice", searchPrice);
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: mounted ? "scale(1.05)" : "scale(1.1)",
          transition: "transform 8s ease-out",
        }}
      />

      {/* Dark overlay - gradient from bottom */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to top, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.6) 40%, rgba(10,10,10,0.25) 100%)",
        }}
      />

      {/* Gold accent line top */}
      <div
        className="absolute top-0 left-0 right-0 z-20 h-0.5"
        style={{ backgroundColor: "#C9A84C", opacity: 0.6 }}
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 pb-20 pt-40 w-full">
        {/* Eyebrow */}
        <div
          className="flex items-center gap-3 mb-6"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
          }}
        >
          <div className="h-px w-10" style={{ backgroundColor: "#C9A84C" }} />
          <span
            className="text-xs tracking-[0.3em] uppercase"
            style={{
              color: "#C9A84C",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            Lagos Real Estate
          </span>
        </div>

        {/* Headline */}
        <h1
          className="mb-6 max-w-4xl"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(2.8rem, 7vw, 6rem)",
            fontWeight: 300,
            color: "#EDEDEA",
            lineHeight: 1.08,
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.9s ease 0.4s, transform 0.9s ease 0.4s",
          }}
        >
          Find Your Place
          <br />
          <em
            style={{
              color: "#C9A84C",
              fontStyle: "italic",
              fontWeight: 300,
            }}
          >
            in Lagos
          </em>
        </h1>

        <p
          className="max-w-xl mb-12 text-base leading-relaxed"
          style={{
            color: "rgba(237,237,234,0.65)",
            fontFamily: "var(--font-dm-sans), sans-serif",
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s",
          }}
        >
          Fred Realtors connects buyers, sellers and tenants with the best
          properties across Lekki, Ikoyi, Victoria Island, Banana Island and
          Ajah.
        </p>

        {/* Search bar */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease 0.8s, transform 0.8s ease 0.8s",
          }}
        >
          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0"
            style={{
              backgroundColor: "rgba(18,18,18,0.92)",
              border: "1px solid rgba(201,168,76,0.3)",
              backdropFilter: "blur(12px)",
            }}
          >
            {/* Type */}
            <div
              className="p-4 lg:p-5"
              style={{ borderRight: "1px solid #2E2E2E" }}
            >
              <label className="input-label">Property Type</label>
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="w-full bg-transparent text-off-white text-sm outline-none appearance-none cursor-pointer"
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  color: "#EDEDEA",
                }}
              >
                <option value="" style={{ backgroundColor: "#1A1A1A" }}>
                  Any Type
                </option>
                <option value="sale" style={{ backgroundColor: "#1A1A1A" }}>
                  For Sale
                </option>
                <option value="rent" style={{ backgroundColor: "#1A1A1A" }}>
                  For Rent
                </option>
                <option value="shortlet" style={{ backgroundColor: "#1A1A1A" }}>
                  Shortlet
                </option>
                <option
                  value="commercial"
                  style={{ backgroundColor: "#1A1A1A" }}
                >
                  Commercial
                </option>
              </select>
            </div>

            {/* Area */}
            <div
              className="p-4 lg:p-5"
              style={{ borderRight: "1px solid #2E2E2E" }}
            >
              <label className="input-label">Area</label>
              <select
                value={searchArea}
                onChange={(e) => setSearchArea(e.target.value)}
                className="w-full bg-transparent text-sm outline-none appearance-none cursor-pointer"
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  color: searchArea ? "#EDEDEA" : "rgba(237,237,234,0.4)",
                }}
              >
                <option value="" style={{ backgroundColor: "#1A1A1A" }}>
                  Any Area
                </option>
                <option
                  value="Lekki"
                  style={{ backgroundColor: "#1A1A1A", color: "#EDEDEA" }}
                >
                  Lekki
                </option>
                <option
                  value="Ikoyi"
                  style={{ backgroundColor: "#1A1A1A", color: "#EDEDEA" }}
                >
                  Ikoyi
                </option>
                <option
                  value="Victoria Island"
                  style={{ backgroundColor: "#1A1A1A", color: "#EDEDEA" }}
                >
                  Victoria Island
                </option>
                <option
                  value="Banana Island"
                  style={{ backgroundColor: "#1A1A1A", color: "#EDEDEA" }}
                >
                  Banana Island
                </option>
                <option
                  value="Ajah"
                  style={{ backgroundColor: "#1A1A1A", color: "#EDEDEA" }}
                >
                  Ajah
                </option>
              </select>
            </div>

            {/* Beds */}
            <div
              className="p-4 lg:p-5"
              style={{ borderRight: "1px solid #2E2E2E" }}
            >
              <label className="input-label">Bedrooms</label>
              <select
                value={searchBeds}
                onChange={(e) => setSearchBeds(e.target.value)}
                className="w-full bg-transparent text-sm outline-none appearance-none cursor-pointer"
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  color: searchBeds ? "#EDEDEA" : "rgba(237,237,234,0.4)",
                }}
              >
                <option value="" style={{ backgroundColor: "#1A1A1A" }}>
                  Any
                </option>
                {[1, 2, 3, 4, 5, "6+"].map((b) => (
                  <option
                    key={b}
                    value={String(b)}
                    style={{ backgroundColor: "#1A1A1A", color: "#EDEDEA" }}
                  >
                    {b} Bedroom{b !== 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>

            {/* Max price */}
            <div
              className="p-4 lg:p-5"
              style={{ borderRight: "1px solid #2E2E2E" }}
            >
              <label className="input-label">Max Price</label>
              <select
                value={searchPrice}
                onChange={(e) => setSearchPrice(e.target.value)}
                className="w-full bg-transparent text-sm outline-none appearance-none cursor-pointer"
                style={{
                  fontFamily: "var(--font-dm-sans), sans-serif",
                  color: searchPrice ? "#EDEDEA" : "rgba(237,237,234,0.4)",
                }}
              >
                <option value="" style={{ backgroundColor: "#1A1A1A" }}>
                  No Limit
                </option>
                <option
                  value="50000000"
                  style={{ backgroundColor: "#1A1A1A", color: "#EDEDEA" }}
                >
                  Up to ₦50M
                </option>
                <option
                  value="100000000"
                  style={{ backgroundColor: "#1A1A1A", color: "#EDEDEA" }}
                >
                  Up to ₦100M
                </option>
                <option
                  value="200000000"
                  style={{ backgroundColor: "#1A1A1A", color: "#EDEDEA" }}
                >
                  Up to ₦200M
                </option>
                <option
                  value="500000000"
                  style={{ backgroundColor: "#1A1A1A", color: "#EDEDEA" }}
                >
                  Up to ₦500M
                </option>
                <option
                  value="1000000000"
                  style={{ backgroundColor: "#1A1A1A", color: "#EDEDEA" }}
                >
                  Up to ₦1B
                </option>
              </select>
            </div>

            {/* Search button */}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 text-sm font-semibold tracking-widest uppercase transition-all duration-300 p-4 lg:p-5 col-span-1 sm:col-span-2 lg:col-span-1"
              style={{
                backgroundColor: "#C9A84C",
                color: "#1A1A1A",
                fontFamily: "var(--font-dm-sans), sans-serif",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#D4B96A")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#C9A84C")
              }
            >
              <Search size={16} />
              Search
            </button>
          </form>
        </div>

        {/* Quick links */}
        <div
          className="flex flex-wrap gap-4 mt-8"
          style={{
            opacity: mounted ? 1 : 0,
            transition: "opacity 0.8s ease 1s",
          }}
        >
          {[
            { label: "Properties for Sale", href: "/properties?type=sale" },
            { label: "Shortlets in VI", href: "/properties?type=shortlet&area=Victoria+Island" },
            { label: "New Developments", href: "/developments" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs tracking-wide transition-colors duration-200"
              style={{
                color: "rgba(237,237,234,0.5)",
                fontFamily: "var(--font-dm-sans), sans-serif",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
                textDecorationColor: "rgba(201,168,76,0.4)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(237,237,234,0.5)")
              }
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
