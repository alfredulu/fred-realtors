"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import StatsCounter from "@/components/StatsCounter";
import { ChevronDown } from "lucide-react";

const team = [
  {
    name: "Fredrick Adeyemi",
    role: "Founder and Managing Director",
    bio: "Fredrick has 18 years of experience in Lagos real estate across residential, commercial and off-plan sales. He founded Fred Realtors in 2013 after leading sales teams at two of Lagos's largest property firms.",
    image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=600&q=80",
  },
  {
    name: "Ngozi Eze",
    role: "Head of Residential Sales",
    bio: "Ngozi specialises in high-end residential properties across Ikoyi, Lekki and Victoria Island. She has closed over 200 residential transactions and is known for her direct, no-nonsense approach to negotiation.",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80",
  },
  {
    name: "Balogun Taiwo",
    role: "Head of Property Management",
    bio: "Taiwo oversees property management for over 80 landlords across Lagos. He handles tenant sourcing, rent collection, maintenance coordination and lease renewals for residential and commercial properties.",
    image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=600&q=80",
  },
];

const faqs = [
  {
    q: "How do I know if a property listed by Fred Realtors has a good title?",
    a: "Before listing any property, we verify the title documents with the Lagos State Land Registry. We do not list properties with unresolved title issues. We can also connect you with a solicitor for an independent title search before you pay.",
  },
  {
    q: "What areas of Lagos do you cover?",
    a: "We primarily operate in Lekki Phase 1 and 2, Ikoyi, Victoria Island, Banana Island, Ajah and Eko Atlantic City. We also handle commercial properties in Apapa and the Mainland on request.",
  },
  {
    q: "What is your agency fee for buying a property?",
    a: "Our standard buyer's agency fee is 5% of the property purchase price plus VAT. This covers full transaction management from inspection to key handover. The fee is paid at the point of signing the offer letter.",
  },
  {
    q: "Do you offer property management services?",
    a: "Yes. We manage residential and commercial properties on behalf of landlords. Our management fee is 10% of annual rent. We handle tenant sourcing, lease agreements, rent collection and maintenance.",
  },
  {
    q: "Can you help me access mortgage financing for a property?",
    a: "We work with licensed mortgage advisors and bank relationship managers who can advise on home loan products. Speak to your assigned agent and they will make the right introduction for your budget and property type.",
  },
  {
    q: "How long does a typical property sale take in Lagos?",
    a: "From accepting an offer to completion, most transactions in Lagos take 4 to 10 weeks. Delays usually come from title verification, legal due diligence or slow document processing. We push to keep things moving.",
  },
];

const stats = [
  { value: 850, suffix: "+", label: "Properties Sold" },
  { value: 1200, suffix: "+", label: "Clients Served" },
  { value: 12, suffix: "", label: "Years Active" },
  { value: 80, suffix: "+", label: "Properties Managed" },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border-b"
      style={{ borderColor: "rgba(26,26,26,0.12)" }}
    >
      <button
        className="w-full flex items-center justify-between py-5 text-left gap-4"
        onClick={() => setOpen((v) => !v)}
      >
        <span
          className="text-base font-light"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            color: "#1A1A1A",
          }}
        >
          {q}
        </span>
        <ChevronDown
          size={18}
          className="shrink-0 transition-transform duration-300"
          style={{ color: "#A8873A", transform: open ? "rotate(180deg)" : "none" }}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? "300px" : "0" }}
      >
        <p
          className="pb-5 text-sm leading-relaxed"
          style={{
            color: "rgba(26,26,26,0.68)",
            fontFamily: "var(--font-dm-sans), sans-serif",
          }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Header */}
      <div
        className="relative py-16 lg:py-24 overflow-hidden"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="section-subheading">Our Story</p>
            <h1 className="section-heading mb-6">
              12 years in
              <br />
              <em style={{ color: "#C9A84C", fontStyle: "italic" }}>Lagos real estate</em>
            </h1>
            <p
              className="text-sm leading-loose"
              style={{
                color: "rgba(237,237,234,0.65)",
                fontFamily: "var(--font-dm-sans), sans-serif",
              }}
            >
              Fred Realtors was founded in 2013 by Fredrick Adeyemi after he
              spent 6 years watching clients lose money in Lagos property
              transactions because agents prioritised their commission over
              their client&apos;s interests.
              <br /><br />
              The business was built on one principle: you only succeed in this
              market if your clients succeed. That means giving honest pricing
              advice even when it costs a listing, verifying every document
              before recommending a purchase, and staying available after the
              deal closes.
              <br /><br />
              Today, over 60% of our business comes from referrals and repeat
              clients. That is the number we are most proud of.
            </p>
          </div>
          <div className="relative h-80 lg:h-96 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80"
              alt="Fred Realtors office"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0 opacity-20"
              style={{ background: "linear-gradient(135deg, #C9A84C 0%, transparent 60%)" }}
            />
          </div>
        </div>
      </div>

      {/* Stats */}
      <StatsCounter stats={stats} />

      {/* Team */}
      <div className="py-16 lg:py-20" style={{ backgroundColor: "#1A1A1A" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subheading">The People</p>
            <h2 className="section-heading mb-14">Meet the team</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div
                  className="overflow-hidden"
                  style={{
                    backgroundColor: "#242424",
                    border: "1px solid #2E2E2E",
                  }}
                >
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover object-top transition-transform duration-700 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: "linear-gradient(to top, rgba(36,36,36,0.8) 0%, transparent 60%)",
                      }}
                    />
                  </div>
                  <div className="p-6">
                    <h3
                      className="text-xl font-light mb-1 text-off-white"
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                    >
                      {member.name}
                    </h3>
                    <p
                      className="text-xs tracking-wide uppercase mb-3"
                      style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
                    >
                      {member.role}
                    </p>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                    >
                      {member.bio}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div
        id="faqs"
        className="py-16 lg:py-20"
        style={{ backgroundColor: "#F5F0E8" }}
      >
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <ScrollReveal>
            <p
              className="text-xs tracking-[0.2em] uppercase mb-4"
              style={{ color: "#A8873A", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Common Questions
            </p>
            <h2
              className="text-3xl lg:text-4xl font-light mb-12"
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                color: "#1A1A1A",
              }}
            >
              Frequently asked questions
            </h2>
          </ScrollReveal>
          <div>
            {faqs.map((faq, i) => (
              <div key={i} style={{ borderColor: "rgba(26,26,26,0.12)" }}>
                <FAQItem q={faq.q} a={faq.a} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
