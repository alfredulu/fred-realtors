import Link from "next/link";
import Image from "next/image";
import { Bed, Bath, Maximize2, MapPin, ArrowRight } from "lucide-react";
import type { Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
  featured?: boolean;
}

const typeBadgeMap: Record<string, { label: string; color: string }> = {
  sale: { label: "Sale", color: "#C9A84C" },
  rent: { label: "Rent", color: "#7DA7C4" },
  shortlet: { label: "Shortlet", color: "#9B7EC8" },
  commercial: { label: "Commercial", color: "#6BAE8A" },
};

export default function PropertyCard({ property, featured }: PropertyCardProps) {
  const badge = typeBadgeMap[property.type];

  return (
    <Link href={`/properties/${property.slug}`} className="block property-card group">
      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{ height: featured ? "280px" : "220px" }}
      >
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="card-image object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(18,18,18,0.92) 0%, rgba(18,18,18,0.15) 55%, transparent 100%)",
          }}
        />

        {/* Type badge */}
        <div className="absolute top-4 left-4">
          <span
            className="text-[0.6rem] font-semibold tracking-[0.18em] uppercase px-2.5 py-1"
            style={{
              backgroundColor: "rgba(18,18,18,0.88)",
              color: badge.color,
              border: `1px solid ${badge.color}40`,
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            {badge.label}
          </span>
        </div>

        {/* Price */}
        <div className="absolute bottom-4 left-4 right-4">
          <p
            className="text-xl font-light leading-tight"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              color: "#EDEDEA",
            }}
          >
            {property.priceLabel}
            {property.pricePeriod && (
              <span
                className="text-sm ml-1.5"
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

      {/* Card body */}
      <div className="p-5">
        {/* Location */}
        <div className="flex items-center gap-1.5 mb-2">
          <MapPin size={12} className="shrink-0" style={{ color: "#C9A84C" }} />
          <span
            className="text-[0.65rem] tracking-[0.12em] uppercase"
            style={{
              color: "rgba(237,237,234,0.45)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            {property.area}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-[1.05rem] font-light mb-4 leading-snug group-hover:text-gold transition-colors duration-300"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            color: "#EDEDEA",
          }}
        >
          {property.title}
        </h3>

        {/* Specs + CTA row */}
        <div
          className="flex items-center justify-between pt-4 gap-3"
          style={{ borderTop: "1px solid #2E2E2E" }}
        >
          {/* Specs */}
          {property.bedrooms > 0 ? (
            <div
              className="flex items-center gap-4 text-[0.7rem] flex-wrap"
              style={{
                color: "rgba(237,237,234,0.5)",
                fontFamily: "var(--font-dm-sans), sans-serif",
              }}
            >
              <span className="flex items-center gap-1.5">
                <Bed size={12} style={{ color: "#C9A84C" }} />
                {property.bedrooms} Bed
              </span>
              <span className="flex items-center gap-1.5">
                <Bath size={12} style={{ color: "#C9A84C" }} />
                {property.bathrooms} Bath
              </span>
              {property.sqm && (
                <span className="flex items-center gap-1.5">
                  <Maximize2 size={11} style={{ color: "#C9A84C" }} />
                  {property.sqm}sqm
                </span>
              )}
            </div>
          ) : (
            <div
              className="flex items-center gap-4 text-[0.7rem]"
              style={{
                color: "rgba(237,237,234,0.5)",
                fontFamily: "var(--font-dm-sans), sans-serif",
              }}
            >
              {property.sqm && (
                <span className="flex items-center gap-1.5">
                  <Maximize2 size={11} style={{ color: "#C9A84C" }} />
                  {property.sqm.toLocaleString()}sqm
                </span>
              )}
              <span>Commercial</span>
            </div>
          )}

          {/* View Details button */}
          <span
            className="flex items-center gap-1 text-[0.65rem] font-semibold tracking-[0.1em] uppercase shrink-0 transition-all duration-300 group-hover:gap-1.5"
            style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
          >
            View
            <ArrowRight size={11} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
