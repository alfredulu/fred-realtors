import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import ScrollReveal from "@/components/ScrollReveal";
import { getFeaturedProperties } from "@/data/properties";

export default function FeaturedListings() {
  const featured = getFeaturedProperties();

  return (
    <section className="py-20 lg:py-28" style={{ backgroundColor: "#1A1A1A" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <ScrollReveal>
            <p className="section-subheading">Featured Properties</p>
            <h2 className="section-heading">
              Hand-picked
              <br />
              <em style={{ color: "#C9A84C", fontStyle: "italic" }}>listings</em>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <Link href="/properties" className="btn-outline self-start">
              View All Properties
            </Link>
          </ScrollReveal>
        </div>

        {/* Grid — asymmetric layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Large card — spans 7 columns */}
          {featured[0] && (
            <ScrollReveal className="lg:col-span-7">
              <PropertyCard property={featured[0]} featured />
            </ScrollReveal>
          )}
          {/* Two stacked cards — spans 5 columns */}
          <div className="lg:col-span-5 flex flex-col gap-4 lg:gap-6">
            {featured[1] && (
              <ScrollReveal delay={100}>
                <PropertyCard property={featured[1]} />
              </ScrollReveal>
            )}
            {featured[2] && (
              <ScrollReveal delay={200}>
                <PropertyCard property={featured[2]} />
              </ScrollReveal>
            )}
          </div>
          {/* Full-width card at bottom */}
          {featured[3] && (
            <ScrollReveal delay={150} className="md:col-span-2 lg:col-span-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 property-card">
                <div className="lg:col-span-5 relative overflow-hidden" style={{ minHeight: "200px" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured[3].images[0]}
                    alt={featured[3].title}
                    className="card-image w-full h-full object-cover"
                    style={{ position: "absolute", inset: 0 }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to right, transparent, rgba(36,36,36,0.9))",
                    }}
                  />
                </div>
                <div
                  className="lg:col-span-7 p-8 flex flex-col justify-center"
                  style={{ backgroundColor: "#242424" }}
                >
                  <span
                    className="text-xs tracking-widest uppercase mb-3"
                    style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    {featured[3].area} &bull; Shortlet
                  </span>
                  <h3
                    className="text-3xl font-light mb-3 text-off-white"
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  >
                    {featured[3].title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-6 line-clamp-2"
                    style={{
                      color: "rgba(237,237,234,0.6)",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                    }}
                  >
                    {featured[3].description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-2xl font-light"
                      style={{
                        fontFamily: "var(--font-cormorant), Georgia, serif",
                        color: "#C9A84C",
                      }}
                    >
                      {featured[3].priceLabel}{" "}
                      <span
                        className="text-base"
                        style={{ color: "rgba(237,237,234,0.5)", fontFamily: "var(--font-dm-sans)" }}
                      >
                        {featured[3].pricePeriod}
                      </span>
                    </span>
                    <Link
                      href={`/properties/${featured[3].slug}`}
                      className="btn-gold text-xs py-2.5 px-5"
                    >
                      View Property
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
}
