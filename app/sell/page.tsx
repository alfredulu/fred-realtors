import ScrollReveal from "@/components/ScrollReveal";
import InquiryForm from "@/components/InquiryForm";
import { ClipboardList, Search, Handshake, FileCheck, Key } from "lucide-react";

const steps = [
  {
    icon: <ClipboardList size={24} />,
    step: "01",
    title: "Submit Your Property",
    body: "Fill in the form below with your property details and we will reach out within 24 hours to schedule a free valuation visit.",
  },
  {
    icon: <Search size={24} />,
    step: "02",
    title: "Free Valuation and Listing",
    body: "Our agent visits the property, advises on pricing based on current market data, and lists it across our platforms and buyer network.",
  },
  {
    icon: <Handshake size={24} />,
    step: "03",
    title: "Viewings and Negotiation",
    body: "We manage all buyer enquiries, schedule viewings and handle price negotiations on your behalf. You deal with us, not with strangers.",
  },
  {
    icon: <FileCheck size={24} />,
    step: "04",
    title: "Documentation and Legal",
    body: "We guide you through the legal process including title document review, deed preparation and regulatory compliance.",
  },
  {
    icon: <Key size={24} />,
    step: "05",
    title: "Completion and Payment",
    body: "Once all parties sign, we facilitate payment through a secure process and handle the key handover. You receive your funds. We close the deal.",
  },
];

const whyPoints = [
  {
    title: "Access to Serious Buyers",
    body: "Our buyer database includes individuals and companies actively looking to purchase in Lagos right now. Your property does not sit on a website waiting. It goes directly to people who are ready to buy.",
  },
  {
    title: "Market-Accurate Pricing",
    body: "We advise on pricing based on what comparable properties actually sold for in your area in the last 12 months. Not what sellers asked for. What buyers paid.",
  },
  {
    title: "You Only Pay When It Sells",
    body: "Our fee is a percentage of the sale price, paid at completion. There are no upfront charges, no listing fees and no charges if the property does not sell.",
  },
];

export default function SellPage() {
  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Header */}
      <div
        className="relative py-16 lg:py-24 overflow-hidden"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="section-subheading">For Property Owners</p>
          <h1 className="section-heading mb-4">Sell Your Property</h1>
          <p
            className="text-sm leading-relaxed max-w-2xl"
            style={{
              color: "rgba(237,237,234,0.6)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            We sell Lagos properties faster and at better prices because we know
            who is buying and what they will pay. No gimmicks. Just results.
          </p>
        </div>
      </div>

      {/* Why list with us */}
      <div
        className="py-16 lg:py-20"
        style={{ backgroundColor: "#F5F0E8" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <p
              className="text-xs tracking-[0.2em] uppercase mb-4"
              style={{ color: "#A8873A", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Why List with Us
            </p>
            <h2
              className="text-3xl lg:text-4xl font-light mb-12"
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                color: "#1A1A1A",
              }}
            >
              Why serious sellers
              <br />choose Fred Realtors
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {whyPoints.map((pt, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div
                  className="p-8 lg:p-10 h-full"
                  style={{ borderLeft: i > 0 ? "1px solid rgba(26,26,26,0.12)" : "none" }}
                >
                  <div
                    className="w-8 h-px mb-6"
                    style={{ backgroundColor: "#A8873A" }}
                  />
                  <h3
                    className="text-xl mb-3"
                    style={{
                      fontFamily: "var(--font-cormorant), Georgia, serif",
                      color: "#1A1A1A",
                      fontWeight: 500,
                    }}
                  >
                    {pt.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      color: "rgba(26,26,26,0.65)",
                      fontFamily: "var(--font-dm-sans), sans-serif",
                    }}
                  >
                    {pt.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Process steps */}
      <div className="py-16 lg:py-20" style={{ backgroundColor: "#1A1A1A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subheading">How It Works</p>
            <h2
              className="text-3xl lg:text-4xl font-light mb-14 text-off-white"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              From listing to completion
            </h2>
          </ScrollReveal>

          <div className="relative">
            {/* Connector line */}
            <div
              className="hidden lg:block absolute left-[2.4rem] top-14 bottom-14 w-px"
              style={{ backgroundColor: "#2E2E2E" }}
            />
            <div className="space-y-8">
              {steps.map((step, i) => (
                <ScrollReveal key={i} delay={i * 80}>
                  <div className="flex gap-8 items-start">
                    <div
                      className="relative z-10 w-20 h-20 shrink-0 flex items-center justify-center"
                      style={{
                        backgroundColor: "#242424",
                        border: "1px solid #C9A84C",
                      }}
                    >
                      <span style={{ color: "#C9A84C" }}>{step.icon}</span>
                    </div>
                    <div className="pt-4">
                      <span
                        className="text-xs tracking-widest text-gold uppercase mb-2 block"
                        style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}
                      >
                        Step {step.step}
                      </span>
                      <h3
                        className="text-xl font-light mb-2 text-off-white"
                        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      >
                        {step.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed max-w-xl"
                        style={{
                          color: "rgba(237,237,234,0.6)",
                          fontFamily: "var(--font-dm-sans), sans-serif",
                        }}
                      >
                        {step.body}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Submission form */}
      <div
        className="py-16 lg:py-20"
        style={{ backgroundColor: "#161616", borderTop: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal>
              <p className="section-subheading">Get Started</p>
              <h2
                className="text-3xl lg:text-4xl font-light mb-4 text-off-white"
                style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
              >
                Submit your property
                <br />
                <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
                  for a free valuation
                </em>
              </h2>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: "rgba(237,237,234,0.6)",
                  fontFamily: "var(--font-dm-sans), sans-serif",
                }}
              >
                Fill in the form and one of our agents will contact you within
                24 hours to schedule a free property valuation visit. No
                obligation.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={150}>
              <PropertySubmissionForm />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}

function PropertySubmissionForm() {
  return (
    <div
      className="p-8"
      style={{
        backgroundColor: "#242424",
        border: "1px solid #2E2E2E",
      }}
    >
      <h3
        className="text-xl font-light mb-6 text-off-white"
        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
      >
        Property Details
      </h3>
      <form className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="input-label">Your Name</label>
            <input type="text" placeholder="Full name" className="input-field" />
          </div>
          <div>
            <label className="input-label">Phone Number</label>
            <input type="tel" placeholder="+234 800 000 0000" className="input-field" />
          </div>
        </div>
        <div>
          <label className="input-label">Email Address</label>
          <input type="email" placeholder="your@email.com" className="input-field" />
        </div>
        <div>
          <label className="input-label">Property Address</label>
          <input type="text" placeholder="Street address, area, Lagos" className="input-field" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="input-label">Property Type</label>
            <select className="input-field">
              <option>Detached House</option>
              <option>Semi-Detached</option>
              <option>Terrace House</option>
              <option>Apartment / Flat</option>
              <option>Commercial Property</option>
              <option>Land</option>
            </select>
          </div>
          <div>
            <label className="input-label">Bedrooms</label>
            <select className="input-field">
              <option>1</option>
              <option>2</option>
              <option>3</option>
              <option>4</option>
              <option>5+</option>
              <option>N/A (Commercial)</option>
            </select>
          </div>
        </div>
        <div>
          <label className="input-label">Asking Price (optional)</label>
          <input type="text" placeholder="₦ 0,000,000" className="input-field" />
        </div>
        <div>
          <label className="input-label">Additional Information</label>
          <textarea rows={3} placeholder="Title document type, current status, any other details..." className="input-field resize-none" />
        </div>
        <button type="submit" className="btn-gold w-full">
          Submit Property
        </button>
        <p
          className="text-xs text-center"
          style={{
            color: "rgba(237,237,234,0.35)",
            fontFamily: "var(--font-dm-sans), sans-serif",
          }}
        >
          We will contact you within 24 hours to arrange a free valuation.
        </p>
      </form>
    </div>
  );
}
