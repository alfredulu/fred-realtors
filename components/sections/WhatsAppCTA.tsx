import { MessageCircle, Phone } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function WhatsAppCTA() {
  return (
    <section
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ backgroundColor: "#111111" }}
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "grayscale(100%)",
        }}
      />
      <div
        className="absolute inset-0 z-0"
        style={{ background: "rgba(17,17,17,0.9)" }}
      />

      {/* Gold line top */}
      <div
        className="absolute top-0 left-0 right-0 h-px z-10"
        style={{ backgroundColor: "#C9A84C", opacity: 0.4 }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <ScrollReveal>
          <p className="section-subheading">Speak to an Agent</p>
          <h2
            className="mb-6"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(2.2rem, 5vw, 4rem)",
              fontWeight: 300,
              color: "#EDEDEA",
              lineHeight: 1.15,
            }}
          >
            Ready to find your
            <br />
            <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
              next property?
            </em>
          </h2>
          <p
            className="text-sm leading-relaxed mb-10 max-w-md mx-auto"
            style={{
              color: "rgba(237,237,234,0.6)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            Our agents are available Monday to Saturday, 8am to 7pm. WhatsApp
            us now and get a response within minutes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/2348080700078"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex items-center gap-2"
            >
              <MessageCircle size={17} />
              WhatsApp Us Now
            </a>
            <a
              href="tel:+2348080700078"
              className="btn-outline flex items-center gap-2"
            >
              <Phone size={16} />
              +234 808 070 0078
            </a>
          </div>

          <p
            className="mt-8 text-xs"
            style={{
              color: "rgba(237,237,234,0.3)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            14 Admiralty Way, Lekki Phase 1, Lagos &nbsp;&bull;&nbsp; Mon &ndash; Sat, 8am &ndash; 7pm
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
