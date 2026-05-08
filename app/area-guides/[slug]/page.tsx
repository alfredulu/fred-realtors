import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { areas, getAreaBySlug } from "@/data/areas";
import { getPropertiesByArea } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";
import ScrollReveal from "@/components/ScrollReveal";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return {};
  return {
    title: `${area.name} Area Guide | Fred Realtors`,
    description: area.description,
  };
}

export default async function AreaDetailPage({ params }: Props) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const areaProperties = getPropertiesByArea(area.name);

  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Hero */}
      <div className="relative h-[50vh] lg:h-[60vh] overflow-hidden">
        <Image
          src={area.image}
          alt={area.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.4) 60%, transparent 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-14">
          <div className="max-w-7xl mx-auto">
            <p
              className="text-xs tracking-[0.2em] uppercase mb-3"
              style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Area Guide
            </p>
            <h1
              className="text-4xl lg:text-6xl font-light text-off-white mb-3"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              {area.name}
            </h1>
            <p
              className="text-sm"
              style={{ color: "rgba(237,237,234,0.65)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              {area.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Price strip */}
      <div
        className="py-5"
        style={{
          backgroundColor: "#242424",
          borderBottom: "1px solid #2E2E2E",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-wrap gap-8">
          <div>
            <p className="text-xs" style={{ color: "rgba(237,237,234,0.4)", fontFamily: "var(--font-dm-sans)" }}>Purchase Price Range</p>
            <p className="text-base font-medium" style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans)" }}>{area.avgPriceRange}</p>
          </div>
          <div>
            <p className="text-xs" style={{ color: "rgba(237,237,234,0.4)", fontFamily: "var(--font-dm-sans)" }}>Annual Rent Range</p>
            <p className="text-base font-medium" style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans)" }}>{area.avgRentRange}</p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Description */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              <h2
                className="text-2xl lg:text-3xl font-light mb-4 text-off-white"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                About {area.name}
              </h2>
              <div className="w-10 h-px mb-6" style={{ backgroundColor: "#C9A84C" }} />
              <p
                className="text-sm leading-loose mb-8"
                style={{ color: "rgba(237,237,234,0.7)", fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                {area.longDescription}
              </p>

              {/* Highlights */}
              <h3
                className="text-xl font-light mb-4 text-off-white"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                Area Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                {area.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={14} style={{ color: "#C9A84C", flexShrink: 0 }} />
                    <span className="text-sm" style={{ color: "rgba(237,237,234,0.7)", fontFamily: "var(--font-dm-sans)" }}>{h}</span>
                  </div>
                ))}
              </div>

              {/* Landmarks */}
              {area.landmarks && (
                <>
                  <h3 className="text-xl font-light mb-4 text-off-white" style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}>Key Landmarks</h3>
                  <ul className="space-y-2">
                    {area.landmarks.map((l, i) => (
                      <li key={i} className="text-sm" style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans)" }}>
                        <span style={{ color: "#C9A84C" }}>&#8212; </span>{l}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <div>
            <ScrollReveal delay={150}>
              {/* Best For */}
              <div
                className="p-6 mb-6"
                style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
              >
                <h3
                  className="text-lg font-light mb-4 text-off-white"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  Best For
                </h3>
                <div className="flex flex-wrap gap-2">
                  {area.bestFor.map((b, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1.5"
                      style={{
                        border: "1px solid rgba(201,168,76,0.4)",
                        color: "#C9A84C",
                        fontFamily: "var(--font-dm-sans), sans-serif",
                      }}
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div
                className="p-6"
                style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
              >
                <p
                  className="text-sm mb-4"
                  style={{ color: "rgba(237,237,234,0.7)", fontFamily: "var(--font-dm-sans)", lineHeight: 1.6 }}
                >
                  Looking to buy or rent in {area.name}? Let us match you to
                  the right property.
                </p>
                <div className="flex flex-col gap-3">
                  <Link
                    href={`/properties?area=${encodeURIComponent(area.name)}`}
                    className="btn-gold text-center"
                  >
                    View {area.name} Properties
                  </Link>
                  <a
                    href="https://wa.me/2348080700078"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-center"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Properties in this area */}
        {areaProperties.length > 0 && (
          <div className="mt-16 pt-14" style={{ borderTop: "1px solid #2E2E2E" }}>
            <p className="section-subheading">Available Now</p>
            <h2
              className="text-3xl font-light mb-10 text-off-white"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Properties in {area.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {areaProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-10">
        <Link href="/area-guides" className="text-sm text-gold" style={{ fontFamily: "var(--font-dm-sans)" }}>
          &larr; All Area Guides
        </Link>
      </div>
    </div>
  );
}
