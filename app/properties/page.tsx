"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PropertyCard from "@/components/PropertyCard";
import { properties, PropertyType } from "@/data/properties";
import { SlidersHorizontal } from "lucide-react";

const areas = ["Lekki Phase 1", "Lekki", "Ikoyi", "Victoria Island", "Banana Island", "Ajah", "Apapa"];

const priceRanges = [
  { label: "Any Price", min: 0, max: Infinity },
  { label: "Up to ₦5M", min: 0, max: 5000000 },
  { label: "₦5M – ₦20M", min: 5000000, max: 20000000 },
  { label: "₦20M – ₦100M", min: 20000000, max: 100000000 },
  { label: "₦100M – ₦300M", min: 100000000, max: 300000000 },
  { label: "Above ₦300M", min: 300000000, max: Infinity },
];

function PropertiesContent() {
  const searchParams = useSearchParams();
  const [type, setType] = useState<string>(searchParams.get("type") || "");
  const [area, setArea] = useState<string>(searchParams.get("area") || "");
  const [beds, setBeds] = useState<string>(searchParams.get("beds") || "");
  const [priceRange, setPriceRange] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setType(searchParams.get("type") || "");
    setArea(searchParams.get("area") || "");
    setBeds(searchParams.get("beds") || "");
  }, [searchParams]);

  const filtered = useMemo(() => {
    const range = priceRanges[priceRange];
    return properties.filter((p) => {
      if (type && p.type !== type) return false;
      if (area && !p.area.toLowerCase().includes(area.toLowerCase())) return false;
      if (beds && p.bedrooms < Number(beds)) return false;
      if (p.price < range.min || p.price > range.max) return false;
      return true;
    });
  }, [type, area, beds, priceRange]);

  const clearFilters = () => {
    setType("");
    setArea("");
    setBeds("");
    setPriceRange(0);
  };

  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Page header */}
      <div
        className="py-14 lg:py-20"
        style={{
          backgroundColor: "#111111",
          borderBottom: "1px solid #2E2E2E",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="section-subheading">Browse</p>
          <h1 className="section-heading">All Properties</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        {/* Filter bar */}
        <div
          className="mb-10 p-5"
          style={{
            backgroundColor: "#242424",
            border: "1px solid #2E2E2E",
          }}
        >
          <div className="flex items-center justify-between mb-4 lg:mb-0">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={15} style={{ color: "#C9A84C" }} />
              <span
                className="text-sm font-medium"
                style={{
                  color: "#EDEDEA",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                }}
              >
                Filter Properties
              </span>
              <span
                className="text-xs px-2 py-0.5 ml-2"
                style={{
                  backgroundColor: "#C9A84C",
                  color: "#1A1A1A",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                }}
              >
                {filtered.length} found
              </span>
            </div>
            <button
              className="lg:hidden text-xs text-gold"
              style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
              onClick={() => setFiltersOpen((v) => !v)}
            >
              {filtersOpen ? "Hide" : "Show"} Filters
            </button>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-4 ${filtersOpen || "hidden lg:grid"}`}
          >
            {/* Type */}
            <div>
              <label className="input-label">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="input-field"
              >
                <option value="">All Types</option>
                <option value="sale">For Sale</option>
                <option value="rent">For Rent</option>
                <option value="shortlet">Shortlet</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="input-label">Price Range</label>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="input-field"
              >
                {priceRanges.map((r, i) => (
                  <option key={i} value={i}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Beds */}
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
                <option value="5">5+</option>
              </select>
            </div>

            {/* Area */}
            <div>
              <label className="input-label">Area</label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="input-field"
              >
                <option value="">All Areas</option>
                {areas.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            {/* Clear */}
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="btn-outline w-full text-center"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p
              className="text-xl mb-4"
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                color: "#EDEDEA",
              }}
            >
              No properties match your filters
            </p>
            <p
              className="text-sm mb-8"
              style={{
                color: "rgba(237,237,234,0.5)",
                fontFamily: "var(--font-dm-sans), sans-serif",
              }}
            >
              Try adjusting your search criteria or browse all listings.
            </p>
            <button onClick={clearFilters} className="btn-gold">
              View All Properties
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense>
      <PropertiesContent />
    </Suspense>
  );
}
