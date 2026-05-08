"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { Send, DollarSign, RefreshCw, Briefcase, Scale } from "lucide-react";

const whyValuation = [
  {
    icon: <DollarSign size={22} />,
    title: "Selling Your Property",
    body: "An accurate valuation tells you what your property is actually worth in today's market, not last year's market. Overpricing loses buyers. Underpricing costs you money. We tell you the right number.",
  },
  {
    icon: <RefreshCw size={22} />,
    title: "Refinancing or Equity Release",
    body: "Banks and mortgage lenders require a current market valuation before approving refinancing or equity release loans. Our valuation reports are structured to meet lender requirements.",
  },
  {
    icon: <Briefcase size={22} />,
    title: "Insurance and Estate Planning",
    body: "Insuring a property at below-market value leaves you exposed. Estate planning and inheritance tax calculations also require accurate valuations to be legally defensible.",
  },
  {
    icon: <Scale size={22} />,
    title: "Disputes and Legal Proceedings",
    body: "Divorce settlements, partnership dissolutions and probate proceedings often require independent property valuations. We provide written reports suitable for legal and court use.",
  },
];

export default function ValuationPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    propertyType: "",
    bedrooms: "",
    description: "",
    reason: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Header */}
      <div
        className="py-16 lg:py-24"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
          <div>
            <p className="section-subheading">Services</p>
            <h1 className="section-heading mb-4">Free Property Valuation</h1>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              We provide honest, market-based valuations for residential and
              commercial properties across Lagos. The valuation is free. We
              visit the property and deliver a written report within 48 hours.
            </p>
          </div>
          <div
            className="p-6"
            style={{ backgroundColor: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.25)" }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: "#C9A84C" }}
              />
              <span
                className="text-xs tracking-widest uppercase"
                style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
              >
                Our Promise
              </span>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "rgba(237,237,234,0.75)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Submit your request today and one of our agents will contact
              you within 24 hours to confirm the inspection time. Your
              written valuation report will be delivered within 48 hours
              of the inspection visit. No hidden fees. No obligation to
              list with us.
            </p>
          </div>
        </div>
      </div>

      {/* Why get a valuation */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <ScrollReveal>
          <p className="section-subheading">Why Get a Valuation</p>
          <h2
            className="text-3xl lg:text-4xl font-light mb-14 text-off-white"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Four reasons to know
            <br />
            <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
              what your property is worth
            </em>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {whyValuation.map((item, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div
                className="p-8 flex gap-6 h-full"
                style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center shrink-0 mt-1"
                  style={{ backgroundColor: "#1A1A1A", color: "#C9A84C", border: "1px solid #2E2E2E" }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3
                    className="text-xl font-light mb-3 text-off-white"
                    style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    {item.body}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Valuation form */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal>
            <p className="section-subheading">Request a Valuation</p>
            <h2
              className="text-3xl lg:text-4xl font-light mb-4 text-off-white"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Get your free
              <br />
              <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
                property valuation
              </em>
            </h2>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Fill in your property details below. We will confirm your
              inspection appointment within 24 hours and deliver the written
              valuation report within 48 hours of the site visit.
            </p>
            <ul className="space-y-2 mt-6">
              {[
                "No cost, no obligation",
                "Inspection by a senior agent, not a junior",
                "Written report in PDF format",
                "Market comparison data included",
              ].map((pt, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-sm"
                  style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                >
                  <span style={{ color: "#C9A84C" }}>&#10003;</span>
                  {pt}
                </li>
              ))}
            </ul>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            {submitted ? (
              <div
                className="p-10 text-center"
                style={{ backgroundColor: "#242424", border: "1px solid #C9A84C" }}
              >
                <div
                  className="w-14 h-14 flex items-center justify-center mx-auto mb-5"
                  style={{ backgroundColor: "#C9A84C", color: "#1A1A1A" }}
                >
                  <Send size={22} />
                </div>
                <h3
                  className="text-2xl font-light mb-3 text-off-white"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  Request Received
                </h3>
                <p
                  className="text-sm"
                  style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                >
                  An agent will call you within 24 hours to confirm your
                  inspection appointment.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 space-y-4"
                style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
              >
                <h3
                  className="text-xl font-light mb-2 text-off-white"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  Your Property Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="input-label">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+234 800 000 0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>
                <div>
                  <label className="input-label">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="input-label">Property Address</label>
                  <input
                    type="text"
                    required
                    placeholder="Street address, area, Lagos"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Property Type</label>
                    <select
                      value={form.propertyType}
                      onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                      className="input-field"
                    >
                      <option value="">Select type</option>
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
                    <select
                      value={form.bedrooms}
                      onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
                      className="input-field"
                    >
                      <option value="">Select</option>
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
                  <label className="input-label">Reason for Valuation</label>
                  <select
                    value={form.reason}
                    onChange={(e) => setForm({ ...form, reason: e.target.value })}
                    className="input-field"
                  >
                    <option value="">Select reason</option>
                    <option>Selling the property</option>
                    <option>Refinancing</option>
                    <option>Insurance purposes</option>
                    <option>Estate planning</option>
                    <option>Legal or court proceedings</option>
                    <option>General knowledge</option>
                  </select>
                </div>
                <div>
                  <label className="input-label">Brief Description (optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Any additional details: current condition, recent renovations, title type..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="input-field resize-none"
                  />
                </div>
                <button type="submit" className="btn-gold w-full">
                  Request Free Valuation
                </button>
                <p
                  className="text-xs text-center"
                  style={{ color: "rgba(237,237,234,0.3)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                >
                  We will call you within 24 hours to confirm the inspection.
                </p>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
