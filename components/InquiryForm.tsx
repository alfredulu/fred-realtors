"use client";

import { useState } from "react";
import { Send } from "lucide-react";

interface InquiryFormProps {
  propertyTitle?: string;
  subject?: string;
}

export default function InquiryForm({ propertyTitle, subject }: InquiryFormProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: propertyTitle
      ? `I am interested in: ${propertyTitle}. Please contact me with more information.`
      : "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production this would POST to an API or email service
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="p-6 text-center"
        style={{
          backgroundColor: "#242424",
          border: "1px solid #C9A84C",
        }}
      >
        <div
          className="w-12 h-12 flex items-center justify-center mx-auto mb-4"
          style={{ backgroundColor: "#C9A84C", color: "#1A1A1A" }}
        >
          <Send size={20} />
        </div>
        <h3
          className="text-xl font-light mb-2"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            color: "#EDEDEA",
          }}
        >
          Enquiry Received
        </h3>
        <p
          className="text-sm"
          style={{
            color: "rgba(237,237,234,0.6)",
            fontFamily: "var(--font-dm-sans), sans-serif",
          }}
        >
          An agent will contact you within 2 working hours.
        </p>
      </div>
    );
  }

  return (
    <div
      className="p-6"
      style={{
        backgroundColor: "#242424",
        border: "1px solid #2E2E2E",
      }}
    >
      <h3
        className="text-xl font-light mb-5"
        style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          color: "#EDEDEA",
        }}
      >
        {subject || "Book a Viewing"}
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="input-label">Full Name</label>
          <input
            type="text"
            required
            placeholder="Emeka Johnson"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="input-field"
          />
        </div>
        <div>
          <label className="input-label">Email Address</label>
          <input
            type="email"
            required
            placeholder="emeka@example.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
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
        <div>
          <label className="input-label">Message</label>
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="input-field resize-none"
          />
        </div>
        <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2">
          <Send size={14} />
          Send Enquiry
        </button>
      </form>
    </div>
  );
}
