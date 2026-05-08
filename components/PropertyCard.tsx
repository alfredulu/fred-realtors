import Link from "next/link";
import Image from "next/image";
import { Bed, Bath, Maximize2, MapPin } from "lucide-react";
import type { Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
  featured?: boolean;
}

const typeBadgeMap: Record<string, { label: string; color: string }> = {
  sale: { label: "For Sale", color: "#C9A84C" },
  rent: { label: "For Rent", color: "#7DA7C4" },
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
        style={{ height: featured ? "280px" : "230px" }}
      >
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="card-image object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(18,18,18,0.85) 0%, rgba(18,18,18,0.1) 60%, transparent 100%)",
          }}
        />
        {/* Type badge */}
        <div className="absolute top-4 left-4">
          <span
            className="text-xs font-semibold tracking-widest uppercase px-3 py-1.5"
            style={{
              backgroundColor: "#1A1A1A",
              color: badge.color,
              border: `1px solid ${badge.color}`,
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            {badge.label}
          </span>
        </div>

        {/* Price overlay on image */}
        <div className="absolute bottom-4 left-4 right-4">
          <p
            className="text-xl font-light"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              color: "#EDEDEA",
            }}
          >
            {property.priceLabel}
            {property.pricePeriod && (
              <span
                className="text-sm ml-1"
                style={{
                  color: "rgba(237,237,234,0.65)",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                }}
              >
                {property.pricePeriod}
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start gap-2 mb-2">
          <MapPin
            size={13}
            className="shrink-0 mt-0.5"
            style={{ color: "#C9A84C" }}
          />
          <span
            className="text-xs tracking-wide uppercase"
            style={{
              color: "rgba(237,237,234,0.55)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            {property.area}
          </span>
        </div>

        <h3
          className="text-lg font-light mb-4 leading-snug group-hover:text-gold transition-colors duration-300"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            color: "#EDEDEA",
          }}
        >
          {property.title}
        </h3>

        {/* Specs */}
        {property.bedrooms > 0 ? (
          <div
            className="flex items-center gap-5 text-xs pt-4"
            style={{
              borderTop: "1px solid #2E2E2E",
              color: "rgba(237,237,234,0.55)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            <span className="flex items-center gap-1.5">
              <Bed size={13} style={{ color: "#C9A84C" }} />
              {property.bedrooms} Bed{property.bedrooms !== 1 ? "s" : ""}
            </span>
            <span className="flex items-center gap-1.5">
              <Bath size={13} style={{ color: "#C9A84C" }} />
              {property.bathrooms} Bath{property.bathrooms !== 1 ? "s" : ""}
            </span>
            {property.sqm && (
              <span className="flex items-center gap-1.5">
                <Maximize2 size={12} style={{ color: "#C9A84C" }} />
                {property.sqm}sqm
              </span>
            )}
          </div>
        ) : (
          <div
            className="flex items-center gap-5 text-xs pt-4"
            style={{
              borderTop: "1px solid #2E2E2E",
              color: "rgba(237,237,234,0.55)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            {property.sqm && (
              <span className="flex items-center gap-1.5">
                <Maximize2 size={12} style={{ color: "#C9A84C" }} />
                {property.sqm.toLocaleString()}sqm
              </span>
            )}
            <span>Commercial Property</span>
          </div>
        )}
      </div>
    </Link>
  );
}
