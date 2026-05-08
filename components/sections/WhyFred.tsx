import ScrollReveal from "@/components/ScrollReveal";
import { ShieldCheck, TrendingUp, Users } from "lucide-react";

const reasons = [
  {
    icon: <ShieldCheck size={28} />,
    title: "Verified Listings Only",
    body: "Every property we list is physically inspected and legally verified. You will not waste time on properties with title issues or inflated prices. What you see is what exists.",
  },
  {
    icon: <TrendingUp size={28} />,
    title: "12 Years of Lagos Market Knowledge",
    body: "We know which streets in Lekki have flooding issues. We know which developments in Ikoyi are overpriced. That knowledge saves our clients money and time, and it comes from 12 years of working this market.",
  },
  {
    icon: <Users size={28} />,
    title: "One Agent, Full Service",
    body: "Your dedicated agent handles everything from the first viewing to key handover. No call centres, no handoffs. You get direct access to the person responsible for your transaction.",
  },
];

export default function WhyFred() {
  return (
    <section
      className="py-20 lg:py-28"
      style={{
        backgroundColor: "#F5F0E8",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <p
            className="text-xs tracking-[0.2em] uppercase mb-4"
            style={{
              color: "#A8873A",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            Why Choose Us
          </p>
          <h2
            className="mb-16 max-w-xl"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              fontWeight: 300,
              color: "#1A1A1A",
              lineHeight: 1.15,
            }}
          >
            Three reasons clients
            <br />
            come back to Fred Realtors
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {reasons.map((reason, i) => (
            <ScrollReveal key={i} delay={i * 120}>
              <div
                className="p-8 lg:p-10 h-full"
                style={{
                  borderLeft: i > 0 ? "1px solid rgba(26,26,26,0.12)" : "none",
                }}
              >
                <div
                  className="mb-6 w-14 h-14 flex items-center justify-center"
                  style={{
                    backgroundColor: "#1A1A1A",
                    color: "#C9A84C",
                  }}
                >
                  {reason.icon}
                </div>
                <h3
                  className="text-xl mb-4"
                  style={{
                    fontFamily: "var(--font-cormorant), Georgia, serif",
                    color: "#1A1A1A",
                    fontWeight: 500,
                  }}
                >
                  {reason.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: "rgba(26,26,26,0.65)",
                    fontFamily: "var(--font-dm-sans), sans-serif",
                  }}
                >
                  {reason.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
