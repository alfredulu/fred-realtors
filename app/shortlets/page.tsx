"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import PropertyCard from "@/components/PropertyCard";
import ScrollReveal from "@/components/ScrollReveal";
import { properties } from "@/data/properties";
import {
  MessageCircle,
  Wifi,
  Zap,
  Wind,
  Tv,
  ShieldCheck,
  Car,
  Coffee,
  Sparkles,
} from "lucide-react";

const shortletProperties = properties.filter((p) => p.type === "shortlet");

const included = [
  { icon: <Wifi size={20} />, label: "High-Speed WiFi" },
  { icon: <Zap size={20} />, label: "24-Hour Power Supply" },
  { icon: <Wind size={20} />, label: "Air Conditioning" },
  { icon: <Tv size={20} />, label: "Smart TV with Streaming" },
  { icon: <Coffee size={20} />, label: "Fully Equipped Kitchen" },
  { icon: <Sparkles size={20} />, label: "Regular Cleaning" },
  { icon: <ShieldCheck size={20} />, label: "24-Hour Security" },
  { icon: <Car size={20} />, label: "Dedicated Parking" },
];

const areas = [...new Set(shortletProperties.map((p) => p.area))];

export default function ShortletsPage() {
  const [area, setArea] = useState("");
  const [beds, setBeds] = useState("");

  const filtered = useMemo(() => {
    return shortletProperties.filter((p) => {
      if (area && !p.area.toLowerCase().includes(area.toLowerCase())) return false;
      if (beds && p.bedrooms < Number(beds)) return false;
      return true;
    });
  }, [area, beds]);

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Hero */}
      <div
        className="relative py-16 lg:py-24 overflow-hidden"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="section-subheading">Short Stays in Lagos</p>
            <h1 className="section-heading mb-4">Shortlet Apartments</h1>
            <p
              className="text-sm leading-relaxed max-w-xl"
              style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Fully furnished apartments for stays from 2 nights. All units
              include power, WiFi and regular cleaning. Better than a hotel.
              Prices quoted per night.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="https://wa.me/2348080700078?text=Hello%20Fred%20Realtors%2C%20I%20am%20looking%20for%20a%20shortlet%20apartment."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex items-center gap-2"
              >
                <MessageCircle size={15} />
                Book via WhatsApp
              </a>
              <a href="#listings" className="btn-outline">
                Browse Apartments
              </a>
            </div>
          </div>
          <div className="relative h-64 lg:h-80 overflow-hidden hidden lg:block">
            <Image
              src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80"
              alt="Shortlet apartment interior"
              fill
              className="object-cover"
              sizes="50vw"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.1) 0%, transparent 60%)" }}
            />
          </div>
        </div>
      </div>

      {/* What is included */}
      <div
        className="py-14"
        style={{ backgroundColor: "#F5F0E8" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <p
              className="text-xs tracking-[0.2em] uppercase mb-3"
              style={{ color: "#A8873A", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Every Shortlet Includes
            </p>
            <h2
              className="text-3xl font-light mb-10"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#1A1A1A" }}
            >
              Everything set up before you arrive
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {included.map((item, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <div
                  className="flex flex-col items-center text-center p-6 gap-3"
                  style={{ backgroundColor: "#1A1A1A" }}
                >
                  <span style={{ color: "#C9A84C" }}>{item.icon}</span>
                  <span
                    className="text-sm"
                    style={{ color: "rgba(237,237,234,0.8)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    {item.label}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Listings */}
      <div id="listings" className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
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
              Filter Shortlets
            </span>
            <span
              className="text-xs px-2 py-0.5"
              style={{ backgroundColor: "#C9A84C", color: "#1A1A1A", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              {filtered.length} available
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => { setArea(""); setBeds(""); }}
                className="btn-outline w-full text-center"
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p
              className="text-xl mb-3"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#EDEDEA" }}
            >
              No shortlets match your filters
            </p>
            <button
              onClick={() => { setArea(""); setBeds(""); }}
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

        {/* Rates note */}
        <ScrollReveal>
          <div
            className="mt-10 p-5 flex gap-4 items-start"
            style={{ backgroundColor: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.2)" }}
          >
            <span
              className="text-gold text-lg font-light shrink-0 mt-0.5"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              ₦
            </span>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              All rates shown are per night. Weekly and monthly rates are
              available at a discount. Minimum stay is 2 nights. Contact us
              via WhatsApp for weekly or monthly pricing and availability
              checks before booking.
            </p>
          </div>
        </ScrollReveal>

        {/* WhatsApp CTA */}
        <ScrollReveal>
          <div
            className="mt-8 p-8 lg:p-12 text-center"
            style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
          >
            <h3
              className="text-2xl lg:text-3xl font-light mb-3 text-off-white"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Ready to book your stay?
            </h3>
            <p
              className="text-sm mb-8 max-w-md mx-auto"
              style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              WhatsApp us with your preferred dates and apartment type and we
              will confirm availability and send you the booking details within
              the hour.
            </p>
            <a
              href="https://wa.me/2348080700078?text=Hello%20Fred%20Realtors%2C%20I%20would%20like%20to%20book%20a%20shortlet%20apartment."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-2"
            >
              <MessageCircle size={16} />
              Book via WhatsApp
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
