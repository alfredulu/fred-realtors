import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import InquiryForm from "@/components/InquiryForm";
import {
  Users,
  Banknote,
  Wrench,
  BarChart3,
  FileText,
  ShieldCheck,
} from "lucide-react";

const services = [
  {
    icon: <Users size={24} />,
    title: "Tenant Sourcing",
    body: "We find qualified tenants for your property through our active buyer and renter database, site listings and referral network. We screen applicants, verify employment and collect references before recommending anyone to you.",
  },
  {
    icon: <Banknote size={24} />,
    title: "Rent Collection",
    body: "We collect rent on your behalf and remit to your account on an agreed schedule. We follow up on late payments, issue reminders and escalate where necessary so you do not have to chase tenants yourself.",
  },
  {
    icon: <Wrench size={24} />,
    title: "Maintenance Coordination",
    body: "When something needs fixing, we coordinate with vetted tradespeople, get quotes where required, oversee the work and keep you informed. Minor repairs are authorised up to a pre-agreed limit without needing your approval each time.",
  },
  {
    icon: <FileText size={24} />,
    title: "Lease Management",
    body: "We prepare tenancy agreements, handle renewals, manage lease extensions and coordinate departures including move-out inspections and deposit reconciliation.",
  },
  {
    icon: <BarChart3 size={24} />,
    title: "Regular Reporting",
    body: "You receive a monthly statement showing rent collected, any expenses incurred and your net income for the period. Annual summaries are provided for your records.",
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Compliance and Documentation",
    body: "We keep records of all transactions, correspondence and property documentation in one place. We advise on landlord obligations under Lagos State tenancy law and flag anything that needs your attention.",
  },
];

const feeStructure = [
  { service: "Tenant Sourcing (one-off)", fee: "50% of first month's rent" },
  { service: "Full Property Management", fee: "10% of annual rent" },
  { service: "Lease Renewal (existing tenant)", fee: "25% of first month's rent" },
  { service: "Maintenance Coordination", fee: "Included in management fee" },
];

const whoItIsFor = [
  "Landlords who live outside Lagos or overseas",
  "Property owners with multiple units who do not want to self-manage",
  "Professionals who do not have time to deal with tenants directly",
  "Investors who want passive income without active involvement",
];

export default function ManagementPage() {
  return (
    <div className="min-h-screen pt-20" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Header */}
      <div
        className="py-16 lg:py-24"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="section-subheading">Services</p>
          <h1 className="section-heading mb-4">Property Management</h1>
          <p
            className="text-sm leading-relaxed max-w-2xl"
            style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
          >
            We manage your Lagos property so you do not have to. From finding
            the right tenant to handling maintenance calls at 10pm, we take
            care of everything between letting and renewal.
          </p>
        </div>
      </div>

      {/* What we cover */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <ScrollReveal>
          <p className="section-subheading">What We Cover</p>
          <h2
            className="text-3xl lg:text-4xl font-light mb-14 text-off-white"
            style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
          >
            Full-service management
            <br />
            <em style={{ color: "#C9A84C", fontStyle: "italic" }}>
              from tenant to termination
            </em>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px" style={{ backgroundColor: "#2E2E2E" }}>
          {services.map((s, i) => (
            <ScrollReveal key={i} delay={i * 70}>
              <div
                className="p-8 h-full"
                style={{ backgroundColor: "#1A1A1A" }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center mb-5"
                  style={{ backgroundColor: "#242424", color: "#C9A84C", border: "1px solid #2E2E2E" }}
                >
                  {s.icon}
                </div>
                <h3
                  className="text-xl font-light mb-3 text-off-white"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  {s.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                >
                  {s.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Who it is for */}
        <div
          className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 py-14 px-8 lg:px-12"
          style={{ backgroundColor: "#F5F0E8" }}
        >
          <ScrollReveal>
            <p
              className="text-xs tracking-[0.2em] uppercase mb-4"
              style={{ color: "#A8873A", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Who It Is For
            </p>
            <h2
              className="text-3xl font-light mb-8"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#1A1A1A" }}
            >
              Built for landlords who
              <br />want hands-off income
            </h2>
            <ul className="space-y-4">
              {whoItIsFor.map((pt, i) => (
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

          {/* Fee structure */}
          <ScrollReveal delay={120}>
            <p
              className="text-xs tracking-[0.2em] uppercase mb-4"
              style={{ color: "#A8873A", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Fee Structure
            </p>
            <h2
              className="text-3xl font-light mb-8"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#1A1A1A" }}
            >
              Simple, transparent pricing
            </h2>
            <div className="space-y-0">
              {feeStructure.map((row, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center py-4"
                  style={{ borderBottom: "1px solid rgba(26,26,26,0.1)" }}
                >
                  <span
                    className="text-sm"
                    style={{ color: "rgba(26,26,26,0.7)", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    {row.service}
                  </span>
                  <span
                    className="text-sm font-medium"
                    style={{ color: "#1A1A1A", fontFamily: "var(--font-dm-sans), sans-serif" }}
                  >
                    {row.fee}
                  </span>
                </div>
              ))}
            </div>
            <p
              className="text-xs mt-4"
              style={{ color: "rgba(26,26,26,0.45)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              All fees are subject to VAT. Contact us for properties with 5 or more units.
            </p>
          </ScrollReveal>
        </div>

        {/* CTA form */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal>
            <p className="section-subheading">Get Started</p>
            <h2
              className="text-3xl lg:text-4xl font-light mb-4 text-off-white"
              style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
            >
              Hand your property
              <br />
              <em style={{ color: "#C9A84C", fontStyle: "italic" }}>over to us</em>
            </h2>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "rgba(237,237,234,0.6)", fontFamily: "var(--font-dm-sans), sans-serif" }}
            >
              Fill in the form and our property management team will contact
              you within 24 hours to discuss your property and agree on next
              steps. There is no obligation.
            </p>
            <Link href="/sell" className="btn-outline inline-block">
              Or list your property for sale
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <InquiryForm subject="Property Management Enquiry" />
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
