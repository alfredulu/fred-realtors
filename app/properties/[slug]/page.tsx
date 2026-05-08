import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Bed, Bath, Maximize2, CheckCircle2, MessageCircle, Phone, Calendar } from "lucide-react";
import { properties, getPropertyBySlug } from "@/data/properties";
import PropertyCard from "@/components/PropertyCard";
import InquiryForm from "@/components/InquiryForm";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: `${property.title} | Fred Realtors`,
    description: property.description,
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const similar = properties
    .filter((p) => p.id !== property.id && (p.area === property.area || p.type === property.type))
    .slice(0, 3);

  const typeBadge: Record<string, string> = {
    sale: "For Sale",
    rent: "For Rent",
    shortlet: "Shortlet",
    commercial: "Commercial",
  };

  const waMessage = encodeURIComponent(
    `Hello Fred Realtors, I am interested in: ${property.title} (${property.priceLabel}). Please share more details.`
  );

  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Hero image */}
      <div className="relative h-[55vh] lg:h-[65vh] overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.2) 60%, transparent 100%)",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-xs font-semibold tracking-widest uppercase px-3 py-1.5"
                style={{
                  backgroundColor: "#1A1A1A",
                  color: "#C9A84C",
                  border: "1px solid #C9A84C",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                }}
              >
                {typeBadge[property.type]}
              </span>
              <div className="flex items-center gap-1.5">
                <MapPin size={13} style={{ color: "#C9A84C" }} />
                <span
                  className="text-xs text-off-white/70"
                  style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
                >
                  {property.area}, Lagos
                </span>
              </div>
            </div>
            <h1
              className="text-3xl lg:text-5xl font-light text-off-white mb-4"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              {property.title}
            </h1>
            <p
              className="text-3xl lg:text-4xl font-light"
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                color: "#C9A84C",
              }}
            >
              {property.priceLabel}
              {property.pricePeriod && (
                <span
                  className="text-lg ml-2"
                  style={{
                    color: "rgba(237,237,234,0.55)",
                    fontFamily: "var(--font-dm-sans), sans-serif",
                  }}
                >
                  {property.pricePeriod}
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Thumbnail strip */}
      {property.images.length > 1 && (
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {property.images.map((img, i) => (
              <div
                key={i}
                className="relative shrink-0 w-28 h-20 overflow-hidden"
                style={{ border: i === 0 ? "2px solid #C9A84C" : "2px solid #2E2E2E" }}
              >
                <Image src={img} alt={`View ${i + 1}`} fill className="object-cover" sizes="112px" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
          {/* Left — details */}
          <div className="lg:col-span-2">
            {/* Specs row */}
            {property.bedrooms > 0 && (
              <div
                className="flex flex-wrap gap-6 p-6 mb-10"
                style={{
                  backgroundColor: "#242424",
                  border: "1px solid #2E2E2E",
                }}
              >
                {[
                  { icon: <Bed size={18} />, label: `${property.bedrooms} Bedroom${property.bedrooms !== 1 ? "s" : ""}` },
                  { icon: <Bath size={18} />, label: `${property.bathrooms} Bathroom${property.bathrooms !== 1 ? "s" : ""}` },
                  ...(property.sqm ? [{ icon: <Maximize2 size={17} />, label: `${property.sqm}sqm` }] : []),
                  ...(property.yearBuilt ? [{ icon: <Calendar size={17} />, label: `Built ${property.yearBuilt}` }] : []),
                ].map((spec, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span style={{ color: "#C9A84C" }}>{spec.icon}</span>
                    <span
                      className="text-sm"
                      style={{
                        color: "rgba(237,237,234,0.8)",
                        fontFamily: "var(--font-dm-sans), sans-serif",
                      }}
                    >
                      {spec.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Description */}
            <div className="mb-10">
              <h2
                className="text-2xl font-light mb-4"
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  color: "#EDEDEA",
                }}
              >
                About this Property
              </h2>
              <div
                className="w-10 h-px mb-6"
                style={{ backgroundColor: "#C9A84C" }}
              />
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: "rgba(237,237,234,0.7)",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                }}
              >
                {property.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h2
                className="text-2xl font-light mb-4"
                style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  color: "#EDEDEA",
                }}
              >
                Features and Amenities
              </h2>
              <div className="w-10 h-px mb-6" style={{ backgroundColor: "#C9A84C" }} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={15} className="shrink-0" style={{ color: "#C9A84C" }} />
                    <span
                      className="text-sm"
                      style={{
                        color: "rgba(237,237,234,0.7)",
                        fontFamily: "var(--font-dm-sans), sans-serif",
                      }}
                    >
                      {f}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — contact sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28">
              {/* WhatsApp quick contact */}
              <div
                className="p-6 mb-4"
                style={{
                  backgroundColor: "#242424",
                  border: "1px solid #2E2E2E",
                }}
              >
                <p
                  className="text-sm mb-4"
                  style={{
                    color: "rgba(237,237,234,0.7)",
                    fontFamily: "var(--font-dm-sans), sans-serif",
                  }}
                >
                  Interested in this property? Speak to an agent now.
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href={`https://wa.me/2348080700078?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold flex items-center justify-center gap-2 text-center"
                  >
                    <MessageCircle size={16} />
                    WhatsApp Us
                  </a>
                  <a
                    href="tel:+2348080700078"
                    className="btn-outline flex items-center justify-center gap-2 text-center"
                  >
                    <Phone size={15} />
                    Call Us
                  </a>
                </div>
              </div>

              {/* Inquiry form */}
              <InquiryForm propertyTitle={property.title} />
            </div>
          </div>
        </div>

        {/* Similar properties */}
        {similar.length > 0 && (
          <div className="mt-20 pt-16" style={{ borderTop: "1px solid #2E2E2E" }}>
            <p className="section-subheading">You Might Also Like</p>
            <h2
              className="text-3xl font-light mb-10 text-off-white"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Similar Properties
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similar.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Back link */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-12">
        <Link
          href="/properties"
          className="text-sm text-gold"
          style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
        >
          &larr; Back to All Properties
        </Link>
      </div>
    </div>
  );
}
