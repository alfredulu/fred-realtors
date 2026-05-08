"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import ScrollReveal from "@/components/ScrollReveal";
import { properties } from "@/data/properties";
import { MessageCircle, FileText, Key, Home } from "lucide-react";

const rentalProperties = properties.filter((p) => p.type === "rent");

const areas = [...new Set(rentalProperties.map((p) => p.area))];

const priceRanges = [
  { label: "Any Price", min: 0, max: Infinity },
  { label: "Up to ₦1.5M/yr", min: 0, max: 1500000 },
  { label: "₦1.5M – ₦4M/yr", min: 1500000, max: 4000000 },
  { label: "₦4M – ₦10M/yr", min: 4000000, max: 10000000 },
  { label: "₦10M – ₦25M/yr", min: 10000000, max: 25000000 },
  { label: "Above ₦25M/yr", min: 25000000, max: Infinity },
];

const steps = [
  {
    icon: <FileText size={22} />,
    step: "01",
    title: "View and Select",
    body: "Browse available rentals and book a viewing through our site or WhatsApp. Our agent will accompany you to every inspection.",
  },
  {
    icon: <Key size={22} />,
    step: "02",
    title: "Sign and Pay",
    body: "Once you find the right property, we prepare the tenancy agreement, collect references and coordinate the agreed rent payment with the landlord.",
  },
  {
    icon: <Home size={22} />,
    step: "03",
    title: "Move In",
    body: "We do a joint inspection with you on move-in day, document the property condition and hand over the keys. You have our number if anything comes up.",
  },
];

export default function RentPage() {
  const [area, setArea] = useState("");
  const [beds, setBeds] = useState("");
  const [priceRange, setPriceRange] = useState(0);

  const filtered = useMemo(() => {
    const range = priceRanges[priceRange];
    return rentalProperties.filter((p) => {
      if (area && !p.area.toLowerCase().includes(area.toLowerCase())) return false;
      if (beds && p.bedrooms < Number(beds)) return false;
      if (p.price < range.min || p.price > range.max) return false;
      return true;
    });
  }, [area, beds, priceRange]);

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Header */}
      <div
        className="py-16 lg:py-24"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="section-subheading">Available Now</p>
          <h1 className="section-heading mb-4">Properties for Rent</h1>
          <p
            className="text-sm leading-relaxed max-w-2xl"
            style={{
              color: "rgba(237,237,234,0.6)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            Long-term rentals across Lekki, Ikoyi, Victoria Island, Banana
            Island and Ajah. All listings are verified and available. Prices
            quoted per annum unless stated otherwise.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {/* Filter bar */}
        <div
          className="mb-10 p-5"
          style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span
              className="text-sm font-medium"
              style={{ color: "#EDEDEA", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Filter Rentals
            </span>
            <span
              className="text-xs px-2 py-0.5"
              style={{
                backgroundColor: "#C9A84C",
                color: "#1A1A1A",
                fontFamily: "var(--font-dm-sans), sans-serif",
              }}
            >
              {filtered.length} found
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="input-label">Annual Rent</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="input-field"
              >
                {priceRanges.map((r, i) => (
                  <option key={i} value={i}>{r.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="input-label">Bedrooms</label>
              <select
                value={beds}
                onChange={(e) => setBeds(e.target.value)}
                className="input-field"
              >
                <option value="">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </div>
            <div>
              <label className="input-label">Area</label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="input-field"
              >
                <option value="">All Areas</option>
                {areas.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => { setArea(""); setBeds(""); setPriceRange(0); }}
                className="btn-outline w-full text-center"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p
              className="text-xl mb-3"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#EDEDEA" }}
            >
              No rentals match your filters
            </p>
            <button
              onClick={() => { setArea(""); setBeds(""); setPriceRange(0); }}
              className="btn-gold mt-4"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}

        {/* How renting works */}
        <div className="mt-24 pt-16" style={{ borderTop: "1px solid #2E2E2E" }}>
          <ScrollReveal>
            <p className="section-subheading">The Process</p>
            <h2
              className="text-3xl lg:text-4xl font-light mb-14 text-off-white"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              How renting with Fred Realtors works
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {steps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div
                  className="p-8 lg:p-10 h-full"
                  style={{
                    backgroundColor: "#242424",
                    borderRight: i < steps.length - 1 ? "1px solid #2E2E2E" : "none",
                  }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className="w-12 h-12 flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "#1A1A1A", color: "#C9A84C", border: "1px solid #C9A84C" }}
                    >
                      {step.icon}
                    </div>
                    <span
                      className="text-3xl font-light"
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "rgba(201,168,76,0.25)" }}
                    >
                      {step.step}
                    </span>
                  </div>
                  <h3
                    className="text-xl font-light mb-3 text-off-white"
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    {step.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* WhatsApp CTA */}
        <ScrollReveal>
          <div
            className="mt-10 p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6"
            style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
          >
            <div>
              <h3
                className="text-2xl font-light mb-2 text-off-white"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                Not seeing what you need?
              </h3>
              <p
                className="text-sm"
                style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                Tell us your requirements and we will find matching properties from our off-market network.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="https://wa.me/2348080700078?text=Hello%20Fred%20Realtors%2C%20I%20am%20looking%20for%20a%20rental%20property."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex items-center gap-2"
              >
                <MessageCircle size={15} />
                WhatsApp Us
              </a>
              <Link href="/properties?type=rent" className="btn-outline">
                All Rentals
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
