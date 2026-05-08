import Image from "next/image";
import Link from "next/link";
import { MapPin, Calendar, Building2 } from "lucide-react";
import { developments } from "@/data/developments";
import ScrollReveal from "@/components/ScrollReveal";
import InquiryForm from "@/components/InquiryForm";

const statusLabel: Record<string, string> = {
  preconstruction: "Pre-Construction",
  foundation: "Foundation Stage",
  superstructure: "Superstructure",
  finishing: "Finishing Stage",
  completed: "Completed",
};

const statusColor: Record<string, string> = {
  preconstruction: "#7DA7C4",
  foundation: "#9B7EC8",
  superstructure: "#C9A84C",
  finishing: "#6BAE8A",
  completed: "#4CAF50",
};

export default function DevelopmentsPage() {
  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Header */}
      <div
        className="py-16 lg:py-24 relative overflow-hidden"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="section-subheading">Off-Plan</p>
          <h1 className="section-heading mb-4">New Developments</h1>
          <p
            className="text-sm leading-relaxed max-w-2xl"
            style={{
              color: "rgba(237,237,234,0.6)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            Buy off-plan and lock in today&apos;s price before the project reaches completion. All developments
            listed by Fred Realtors are from reputable developers with verified approvals and transparent
            payment structures.
          </p>
        </div>
      </div>

      {/* Developments grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="space-y-10">
          {developments.map((dev, i) => (
            <ScrollReveal key={dev.id} delay={i * 80}>
              <div
                className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden transition-all duration-300 group dev-card"
                style={{
                  backgroundColor: "#242424",
                  border: "1px solid #2E2E2E",
                }}
              >
                {/* Image */}
                <div
                  className="lg:col-span-5 relative overflow-hidden"
                  style={{ minHeight: "280px" }}
                >
                  <Image
                    src={dev.image}
                    alt={dev.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to right, transparent 60%, rgba(36,36,36,0.8))",
                    }}
                  />
                  {/* Status badge */}
                  <div className="absolute top-5 left-5">
                    <span
                      className="text-xs font-semibold tracking-widest uppercase px-3 py-1.5"
                      style={{
                        backgroundColor: "rgba(18,18,18,0.9)",
                        color: statusColor[dev.status],
                        border: `1px solid ${statusColor[dev.status]}`,
                        fontFamily: "var(--font-dm-sans), sans-serif",
                      }}
                    >
                      {statusLabel[dev.status]}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col">
                  <div className="flex flex-wrap gap-4 mb-4 text-xs" style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}>
                    <span className="flex items-center gap-1.5" style={{ color: "rgba(237,237,234,0.5)" }}>
                      <MapPin size={12} style={{ color: "#C9A84C" }} />
                      {dev.area}
                    </span>
                    <span className="flex items-center gap-1.5" style={{ color: "rgba(237,237,234,0.5)" }}>
                      <Building2 size={12} style={{ color: "#C9A84C" }} />
                      {dev.type}
                    </span>
                    <span className="flex items-center gap-1.5" style={{ color: "rgba(237,237,234,0.5)" }}>
                      <Calendar size={12} style={{ color: "#C9A84C" }} />
                      Completion: {dev.completionDate}
                    </span>
                  </div>

                  <h2
                    className="text-2xl lg:text-3xl font-light mb-2 text-off-white"
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  >
                    {dev.name}
                  </h2>
                  <p
                    className="text-xs mb-4"
                    style={{
                      color: "rgba(237,237,234,0.4)",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                    }}
                  >
                    Developer: {dev.developer}
                  </p>
                  <p
                    className="text-sm leading-relaxed mb-6 flex-1"
                    style={{
                      color: "rgba(237,237,234,0.65)",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                    }}
                  >
                    {dev.description.slice(0, 220)}...
                  </p>

                  {/* Progress bar */}
                  <div className="mb-6">
                    <div className="flex justify-between mb-2">
                      <span
                        className="text-xs"
                        style={{
                          color: "rgba(237,237,234,0.5)",
                          fontFamily: "var(--font-dm-sans), sans-serif",
                        }}
                      >
                        Construction Progress
                      </span>
                      <span
                        className="text-xs font-semibold"
                        style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
                      >
                        {dev.progressPercent}%
                      </span>
                    </div>
                    <div
                      className="h-1.5 w-full"
                      style={{ backgroundColor: "#2E2E2E" }}
                    >
                      <div
                        className="h-full transition-all duration-1000"
                        style={{
                          width: `${dev.progressPercent}%`,
                          backgroundColor: "#C9A84C",
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <p
                        className="text-xs mb-1"
                        style={{
                          color: "rgba(237,237,234,0.4)",
                          fontFamily: "var(--font-dm-sans), sans-serif",
                        }}
                      >
                        Starting From
                      </p>
                      <p
                        className="text-2xl font-light"
                        style={{
                          fontFamily: "var(--font-cormorant), Georgia, serif",
                          color: "#C9A84C",
                        }}
                      >
                        {dev.startingPriceLabel}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs"
                        style={{
                          color: "rgba(237,237,234,0.45)",
                          fontFamily: "var(--font-dm-sans), sans-serif",
                        }}
                      >
                        {dev.availableUnits} of {dev.totalUnits} units available
                      </span>
                      <a
                        href="#register"
                        className="btn-gold text-xs py-2.5 px-5"
                      >
                        Register Interest
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Register interest section */}
        <div id="register" className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal>
            <p className="section-subheading">Get Priority Access</p>
            <h2
              className="text-3xl lg:text-4xl font-light mb-6 text-off-white"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Register your interest
              <br />
              <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
                before units are released
              </em>
            </h2>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{
                color: "rgba(237,237,234,0.6)",
                fontFamily: "var(--font-dm-sans), sans-serif",
              }}
            >
              Off-plan buyers who register early get first choice of units and
              early-bird pricing. Leave your details and our development team
              will reach out within 24 hours.
            </p>
            <ul className="space-y-2">
              {[
                "Early-bird pricing before public launch",
                "First choice of floor and unit type",
                "Flexible payment plans across 18 to 36 months",
                "Full developer documentation provided upfront",
              ].map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm"
                  style={{
                    color: "rgba(237,237,234,0.7)",
                    fontFamily: "var(--font-dm-sans), sans-serif",
                  }}
                >
                  <span className="mt-0.5" style={{ color: "#C9A84C" }}>&#10003;</span>
                  {pt}
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <InquiryForm subject="Register Interest in a Development" />
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
