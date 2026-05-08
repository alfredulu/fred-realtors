"use client";

import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import { areas } from "@/data/areas";

export default function NeighborhoodSpotlight() {
  return (
    <section className="py-20 lg:py-28" style={{ backgroundColor: "#161616" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <p className="section-subheading">Where We Operate</p>
          <h2 className="section-heading mb-14">
            Lagos&apos;s most
            <br />
            <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
              sought-after areas
            </em>
          </h2>
        </ScrollReveal>

        {/* Horizontal scroll strip on mobile, grid on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {areas.map((area, i) => (
            <ScrollReveal key={area.id} delay={i * 80}>
              <Link
                href={`/area-guides/${area.slug}`}
                className="block relative overflow-hidden group"
                style={{ height: i === 2 ? "380px" : "320px" }} // Middle one taller - break the grid
              >
                <Image
                  src={area.image}
                  alt={area.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                />
                {/* Gradient */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.3) 60%, transparent 100%)",
                  }}
                />
                {/* Gold border on hover - via group-hover CSS */}
                <div
                  className="absolute inset-0 border-2 border-transparent transition-all duration-300 group-hover:border-gold"
                />
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3
                    className="text-xl font-light text-off-white mb-1"
                    style={{
                      fontFamily: "var(--font-cormorant), Georgia, serif",
                    }}
                  >
                    {area.name}
                  </h3>
                  <p
                    className="text-xs"
                    style={{
                      color: "#C9A84C",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                    }}
                  >
                    {area.avgPriceRange}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
