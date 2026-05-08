import Image from "next/image";
import Link from "next/link";
import { areas } from "@/data/areas";
import ScrollReveal from "@/components/ScrollReveal";

export default function AreaGuidesPage() {
  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Header */}
      <div
        className="py-16 lg:py-24"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="section-subheading">Explore Lagos</p>
          <h1 className="section-heading mb-4">Area Guides</h1>
          <p
            className="text-sm leading-relaxed max-w-2xl"
            style={{
              color: "rgba(237,237,234,0.6)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            Where you buy matters as much as what you buy. Each area of Lagos
            has its own character, price range and buyer profile. These guides
            help you decide where your money works best.
          </p>
        </div>
      </div>

      {/* Areas */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((area, i) => (
            <ScrollReveal key={area.id} delay={i * 80}>
              <Link
                href={`/area-guides/${area.slug}`}
                className="block overflow-hidden group transition-all duration-300 area-card"
                style={{
                  backgroundColor: "#242424",
                  border: "1px solid #2E2E2E",
                }}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={area.image}
                    alt={area.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(36,36,36,0.95) 0%, rgba(36,36,36,0.2) 60%, transparent 100%)",
                    }}
                  />
                </div>
                {/* Content */}
                <div className="p-6">
                  <h2
                    className="text-2xl font-light mb-1 text-off-white group-hover:text-gold transition-colors duration-300"
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  >
                    {area.name}
                  </h2>
                  <p
                    className="text-xs mb-4"
                    style={{
                      color: "#C9A84C",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                    }}
                  >
                    {area.tagline}
                  </p>
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{
                      color: "rgba(237,237,234,0.6)",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                    }}
                  >
                    {area.description.slice(0, 160)}...
                  </p>
                  <div
                    className="pt-4 flex justify-between items-center"
                    style={{ borderTop: "1px solid #2E2E2E" }}
                  >
                    <div>
                      <p
                        className="text-xs mb-0.5"
                        style={{
                          color: "rgba(237,237,234,0.4)",
                          fontFamily: "var(--font-dm-sans), sans-serif",
                        }}
                      >
                        Buy from
                      </p>
                      <p
                        className="text-sm font-medium"
                        style={{
                          color: "#EDEDEA",
                          fontFamily: "var(--font-dm-sans), sans-serif",
                        }}
                      >
                        {area.avgPriceRange}
                      </p>
                    </div>
                    <span
                      className="text-xs"
                      style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
                    >
                      Read Guide &rarr;
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
