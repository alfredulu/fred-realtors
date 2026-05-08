"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  { value: "", label: "General Enquiry" },
  { value: "valuation", label: "Free Property Valuation" },
  { value: "management", label: "Property Management" },
  { value: "investment", label: "Investment Advisory" },
  { value: "buying", label: "Help Buying a Property" },
  { value: "selling", label: "Help Selling a Property" },
  { value: "renting", label: "Help Finding a Rental" },
];

function ContactForm() {
  const searchParams = useSearchParams();
  const defaultService = searchParams.get("service") || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: defaultService,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="p-10 text-center"
        style={{ backgroundColor: "#242424", border: "1px solid #C9A84C" }}
      >
        <div
          className="w-14 h-14 flex items-center justify-center mx-auto mb-5"
          style={{ backgroundColor: "#C9A84C", color: "#1A1A1A" }}
        >
          <MessageCircle size={24} />
        </div>
        <h3
          className="text-2xl font-light mb-3 text-off-white"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          Message Received
        </h3>
        <p
          className="text-sm"
          style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
        >
          An agent will contact you within 2 working hours during business
          hours. For urgent matters, WhatsApp us directly.
        </p>
        <a
          href="https://wa.me/2348080700078"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold inline-flex items-center gap-2 mt-6"
        >
          <MessageCircle size={15} />
          WhatsApp Us Now
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-8 lg:p-10 space-y-5"
      style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
    >
      <h3
        className="text-2xl font-light mb-6 text-off-white"
        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
      >
        Send Us a Message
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
        <label className="input-label">I Need Help With</label>
        <select
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="input-field"
        >
          {services.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="input-label">Message</label>
        <textarea
          rows={5}
          required
          placeholder="Tell us what you need..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="input-field resize-none"
        />
      </div>
      <button type="submit" className="btn-gold w-full">
        Send Message
      </button>
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Header */}
      <div
        className="py-16 lg:py-24"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="section-subheading">Get in Touch</p>
          <h1 className="section-heading mb-4">Contact Us</h1>
          <p
            className="text-sm leading-relaxed max-w-2xl"
            style={{
              color: "rgba(237,237,234,0.6)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            Our agents are available Monday to Saturday, 8am to 7pm. For urgent
            matters outside these hours, WhatsApp us and we will respond as soon
            as possible.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <ScrollReveal>
              {/* Direct contact */}
              <div
                className="p-6"
                style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
              >
                <h3
                  className="text-xl font-light mb-5 text-off-white"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  Direct Contact
                </h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: <MessageCircle size={16} />,
                      label: "WhatsApp",
                      value: "+234 808 070 0078",
                      href: "https://wa.me/2348080700078",
                      external: true,
                    },
                    {
                      icon: <Phone size={16} />,
                      label: "Phone",
                      value: "+234 808 070 0078",
                      href: "tel:+2348080700078",
                      external: false,
                    },
                    {
                      icon: <Mail size={16} />,
                      label: "Email",
                      value: "fredrealtors@gmail.com",
                      href: "mailto:fredrealtors@gmail.com",
                      external: false,
                    },
                  ].map((item, i) => (
                    <a
                      key={i}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4 group"
                    >
                      <div
                        className="w-9 h-9 flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: "rgba(201,168,76,0.1)", color: "#C9A84C" }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p
                          className="text-xs uppercase tracking-wide mb-0.5"
                          style={{ color: "rgba(237,237,234,0.4)", fontFamily: "var(--font-dm-sans)" }}
                        >
                          {item.label}
                        </p>
                        <p
                          className="text-sm group-hover:text-gold transition-colors"
                          style={{ color: "#EDEDEA", fontFamily: "var(--font-dm-sans)" }}
                        >
                          {item.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              {/* Office */}
              <div
                className="p-6"
                style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
              >
                <h3
                  className="text-xl font-light mb-5 text-off-white"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  Our Office
                </h3>
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className="w-9 h-9 flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(201,168,76,0.1)", color: "#C9A84C" }}
                  >
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "#EDEDEA", fontFamily: "var(--font-dm-sans)" }}
                    >
                      14 Admiralty Way
                      <br />
                      Lekki Phase 1
                      <br />
                      Lagos, Nigeria
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div
                    className="w-9 h-9 flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "rgba(201,168,76,0.1)", color: "#C9A84C" }}
                  >
                    <Clock size={16} />
                  </div>
                  <div>
                    <p
                      className="text-xs uppercase tracking-wide mb-1"
                      style={{ color: "rgba(237,237,234,0.4)", fontFamily: "var(--font-dm-sans)" }}
                    >
                      Office Hours
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: "#EDEDEA", fontFamily: "var(--font-dm-sans)" }}
                    >
                      Mon – Fri: 8:00am – 6:00pm
                      <br />
                      Saturday: 9:00am – 4:00pm
                      <br />
                      <span style={{ color: "rgba(237,237,234,0.4)" }}>
                        Sunday: Closed
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/2348080700078"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex items-center justify-center gap-2 w-full text-center py-4"
              >
                <MessageCircle size={18} />
                WhatsApp Us Now
              </a>
            </ScrollReveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <ScrollReveal delay={100}>
              <Suspense>
                <ContactForm />
              </Suspense>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
