import ScrollReveal from "@/components/ScrollReveal";

const testimonials = [
  {
    quote:
      "I was trying to buy a house in Lekki for two years. Three other agents wasted my time with properties that had court injunctions. Fred Realtors showed me three options, all verified, and I moved in within 6 weeks of the first viewing.",
    name: "Chukwuemeka Obi",
    role: "Business Owner",
    location: "Lekki Phase 1",
    initial: "C",
  },
  {
    quote:
      "I relocated from Abuja and needed a good shortlet in VI while I sorted a long-term place. The apartment was exactly as described. Clean, good power, WiFi worked. When I was ready to rent properly, I went back to the same agent.",
    name: "Amina Suleiman",
    role: "Senior Manager, Telecoms",
    location: "Victoria Island",
    initial: "A",
  },
  {
    quote:
      "We sold our Ikoyi property through Fred Realtors at a price that two other agencies told us was too high. They knew buyers who were looking for exactly what we had. The whole sale took less than 3 months.",
    name: "Mr. and Mrs. Adeyemi",
    role: "Property Owners",
    location: "Old Ikoyi",
    initial: "A",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28" style={{ backgroundColor: "#1A1A1A" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <p className="section-subheading">Client Feedback</p>
          <h2 className="section-heading mb-14">
            What our clients
            <br />
            <em style={{ color: "#C9A84C", fontStyle: "italic" }}>say</em>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 120}>
              <div
                className="p-8 h-full flex flex-col"
                style={{
                  backgroundColor: "#242424",
                  border: "1px solid #2E2E2E",
                }}
              >
                {/* Quote mark */}
                <div
                  className="text-6xl font-light leading-none mb-6 -mt-2"
                  style={{
                    fontFamily: "var(--font-cormorant), Georgia, serif",
                    color: "#C9A84C",
                    opacity: 0.6,
                  }}
                >
                  &ldquo;
                </div>
                <p
                  className="text-sm leading-relaxed flex-1 mb-8"
                  style={{
                    color: "rgba(237,237,234,0.75)",
                    fontFamily: "var(--font-dm-sans), sans-serif",
                  }}
                >
                  {t.quote}
                </p>
                {/* Author */}
                <div className="flex items-center gap-4 pt-6" style={{ borderTop: "1px solid #2E2E2E" }}>
                  <div
                    className="w-10 h-10 flex items-center justify-center shrink-0 text-sm font-semibold"
                    style={{
                      backgroundColor: "#C9A84C",
                      color: "#1A1A1A",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                    }}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p
                      className="text-sm font-medium"
                      style={{
                        color: "#EDEDEA",
                        fontFamily: "var(--font-dm-sans), sans-serif",
                      }}
                    >
                      {t.name}
                    </p>
                    <p
                      className="text-xs"
                      style={{
                        color: "rgba(237,237,234,0.45)",
                        fontFamily: "var(--font-dm-sans), sans-serif",
                      }}
                    >
                      {t.role} &bull; {t.location}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
