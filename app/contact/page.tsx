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
    <div className="min-h-screen pt-28" style={{ backgroundColor: "#1A1A1A" }}>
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
                <div className="grid grid-cols-2 gap-4">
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
                      value: "alfredulu3328@gmail.com",
                      href: "mailto:alfredulu3328@gmail.com",
                      external: false,
                    },
                    {
                      icon: (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" width={16} height={16}>
                          <rect x="2" y="2" width="20" height="20" rx="5" />
                          <circle cx="12" cy="12" r="4" />
                          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                        </svg>
                      ),
                      label: "Instagram",
                      value: "@fredrealtors",
                      href: "https://instagram.com/fredrealtors",
                      external: true,
                    },
                    {
                      icon: (
                        <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
                          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                      ),
                      label: "Facebook",
                      value: "Fred Realtors",
                      href: "https://facebook.com/fredrealtors",
                      external: true,
                    },
                    {
                      icon: (
                        <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}>
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      ),
                      label: "LinkedIn",
                      value: "Fred Realtors",
                      href: "https://linkedin.com/company/fredrealtors",
                      external: true,
                    },
                  ].map((item, i) => (
                    <a
                      key={i}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-3 group"
                    >
                      <div
                        className="w-8 h-8 flex items-center justify-center shrink-0"
                        style={{ backgroundColor: "rgba(201,168,76,0.1)", color: "#C9A84C" }}
                      >
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p
                          className="text-[0.6rem] uppercase tracking-wide mb-0.5"
                          style={{ color: "rgba(237,237,234,0.4)", fontFamily: "var(--font-dm-sans)" }}
                        >
                          {item.label}
                        </p>
                        <p
                          className="text-xs leading-snug group-hover:text-gold transition-colors break-all"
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
              {/* Social links */}
              <div
                className="p-6"
                style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
              >
                <h3
                  className="text-xl font-light mb-5 text-off-white"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  Follow Us
                </h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    {
                      label: "Instagram",
                      href: "https://instagram.com/fredrealtors",
                      icon: (
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                      ),
                    },
                    {
                      label: "Facebook",
                      href: "https://facebook.com/fredrealtors",
                      icon: (
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                      ),
                    },
                    {
                      label: "X / Twitter",
                      href: "https://x.com/fredrealtors",
                      icon: (
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      ),
                    },
                    {
                      label: "LinkedIn",
                      href: "https://linkedin.com/company/fredrealtors",
                      icon: (
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      ),
                    },
                    {
                      label: "WhatsApp",
                      href: "https://wa.me/2348080700078",
                      icon: (
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                      ),
                    },
                  ].map((s, i) => (
                    <a
                      key={i}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-10 h-10 flex items-center justify-center transition-colors"
                      style={{ backgroundColor: "rgba(201,168,76,0.1)", color: "rgba(237,237,234,0.5)" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color = "#C9A84C";
                        (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(201,168,76,0.2)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color = "rgba(237,237,234,0.5)";
                        (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(201,168,76,0.1)";
                      }}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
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
