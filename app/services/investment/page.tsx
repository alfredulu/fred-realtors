import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import { MessageCircle, TrendingUp, Building2, Home, Landmark } from "lucide-react";

const reasons = [
  {
    stat: "15% – 25%",
    label: "Average annual rental yield in prime Lagos areas",
    body: "Properties in Lekki, Ikoyi and Victoria Island consistently deliver rental yields well above inflation. In areas like Lekki Phase 1, fully serviced apartments regularly return 18% or more per year on purchase price.",
  },
  {
    stat: "3x – 8x",
    label: "Capital appreciation in 10 years across key corridors",
    body: "Investors who bought in Lekki Phase 1 in 2014 saw values multiply between 3 and 8 times by 2024. Infrastructure improvements along the Lekki-Epe corridor continue to drive appreciation in Ajah and beyond.",
  },
  {
    stat: "USD",
    label: "Naira-denominated assets provide natural hedge",
    body: "Lagos prime real estate is increasingly priced and transacted in USD for high-end properties, providing a natural hedge against Naira devaluation. Shortlet properties in VI and Ikoyi take payment in both currencies.",
  },
];

const investmentTypes = [
  {
    icon: <Home size={26} />,
    title: "Buy-to-Let Residential",
    description:
      "Purchase a flat, house or duplex and rent it out long-term. Best for steady income with moderate capital growth. Lekki Phase 1, Ajah and Ikoyi are the strongest markets for this strategy.",
    suitedTo: "First-time investors, pension planning, stable income",
    minEntry: "From ₦15,000,000",
  },
  {
    icon: <Building2 size={26} />,
    title: "Off-Plan Development",
    description:
      "Buy a unit before or during construction at a pre-completion price. Upon completion, you either sell at the market rate or rent out at the current rate. Requires patience but delivers the best returns when timed well.",
    suitedTo: "Investors with 18 to 36 month horizon, growth-focused",
    minEntry: "From ₦95,000,000",
  },
  {
    icon: <Landmark size={26} />,
    title: "Commercial Property",
    description:
      "Office space, retail units and warehouses in Lagos generate strong yields and multi-year leases. Tenants are typically businesses, which means fewer management issues than residential. High entry point but strong cash flow.",
    suitedTo: "Experienced investors, corporate tenants preferred",
    minEntry: "From ₦28,000,000 per annum (lease)",
  },
];

const howWeHelp = [
  "Identify investment-grade properties before they reach the open market",
  "Advise on areas and property types with the strongest current yield and growth",
  "Review title documents and flag legal risk before you commit",
  "Connect you with legal, financial and mortgage advisors in our network",
  "Manage the purchased property on your behalf if required",
  "Provide quarterly market updates so your portfolio decisions are based on current data",
];

export default function InvestmentPage() {
  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Header */}
      <div
        className="relative py-16 lg:py-24 overflow-hidden"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="section-subheading">Services</p>
            <h1 className="section-heading mb-4">Investment Advisory</h1>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Lagos real estate is one of Nigeria's most reliable asset classes.
              Fred Realtors helps serious investors find the right properties,
              understand the numbers and build portfolios that perform.
            </p>
          </div>
          <div className="relative h-64 lg:h-80 overflow-hidden hidden lg:block">
            <Image
              src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80"
              alt="Lagos skyline"
              fill
              className="object-cover"
              sizes="50vw"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to left, transparent, rgba(17,17,17,0.7))" }}
            />
          </div>
        </div>
      </div>

      {/* Why Lagos */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <ScrollReveal>
          <p className="section-subheading">The Case for Lagos</p>
          <h2
            className="text-3xl lg:text-4xl font-light mb-14 text-off-white"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Why invest in
            <br />
            <em style={{ color: "#C9A84C", fontStyle: "italic" }}>Lagos real estate</em>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <div
                className="p-8 h-full flex flex-col"
                style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
              >
                <div className="mb-4">
                  <span
                    className="text-4xl font-light block mb-1"
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#C9A84C" }}
                  >
                    {r.stat}
                  </span>
                  <span
                    className="text-xs uppercase tracking-wide"
                    style={{ color: "rgba(237,237,234,0.4)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    {r.label}
                  </span>
                </div>
                <div className="w-10 h-px mb-5" style={{ backgroundColor: "#C9A84C" }} />
                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: "rgba(237,237,234,0.65)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                >
                  {r.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Investment types */}
        <div className="mt-20">
          <ScrollReveal>
            <p className="section-subheading">Strategies</p>
            <h2
              className="text-3xl lg:text-4xl font-light mb-14 text-off-white"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Three ways to invest
              <br />in Lagos property
            </h2>
          </ScrollReveal>

          <div className="space-y-6">
            {investmentTypes.map((type, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div
                  className="grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden"
                  style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
                >
                  {/* Icon panel */}
                  <div
                    className="lg:col-span-1 flex items-center justify-center p-6"
                    style={{ backgroundColor: "#1A1A1A", borderRight: "1px solid #2E2E2E" }}
                  >
                    <span style={{ color: "#C9A84C" }}>{type.icon}</span>
                  </div>
                  {/* Content */}
                  <div className="lg:col-span-8 p-8">
                    <h3
                      className="text-2xl font-light mb-3 text-off-white"
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    >
                      {type.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed mb-4"
                      style={{ color: "rgba(237,237,234,0.65)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                    >
                      {type.description}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "rgba(237,237,234,0.4)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                    >
                      <span style={{ color: "#C9A84C" }}>Best for: </span>
                      {type.suitedTo}
                    </p>
                  </div>
                  {/* Entry point */}
                  <div
                    className="lg:col-span-3 flex flex-col items-center justify-center p-8 text-center"
                    style={{ borderLeft: "1px solid #2E2E2E" }}
                  >
                    <p
                      className="text-xs uppercase tracking-wide mb-2"
                      style={{ color: "rgba(237,237,234,0.4)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                    >
                      Entry Point
                    </p>
                    <p
                      className="text-lg font-light"
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#C9A84C" }}
                    >
                      {type.minEntry}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* How Fred Realtors helps */}
        <div
          className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-14 px-8 lg:px-12"
          style={{ backgroundColor: "#F5F0E8" }}
        >
          <ScrollReveal>
            <p
              className="text-xs tracking-[0.2em] uppercase mb-4"
              style={{ color: "#A8873A", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              How We Help
            </p>
            <h2
              className="text-3xl font-light mb-8"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#1A1A1A" }}
            >
              What Fred Realtors
              <br />does for investors
            </h2>
            <ul className="space-y-3">
              {howWeHelp.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm"
                  style={{ color: "rgba(26,26,26,0.7)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                >
                  <span className="mt-0.5 shrink-0" style={{ color: "#A8873A" }}>&#10003;</span>
                  {pt}
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <div
              className="p-8"
              style={{ backgroundColor: "#1A1A1A" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp size={20} style={{ color: "#C9A84C" }} />
                <h3
                  className="text-xl font-light text-off-white"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  Book an Investment Consultation
                </h3>
              </div>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                Talk to one of our investment advisors about your budget,
                goals and timeline. We will outline the options that make
                sense for your specific situation. No obligation.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://wa.me/2348080700078?text=Hello%20Fred%20Realtors%2C%20I%20would%20like%20to%20discuss%20investment%20opportunities%20in%20Lagos."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex items-center justify-center gap-2"
                >
                  <MessageCircle size={15} />
                  WhatsApp an Advisor
                </a>
                <Link href="/developments" className="btn-outline text-center">
                  View Off-Plan Projects
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
