"use client";

import { useState, useCallback } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { Calculator, TrendingDown, RefreshCw } from "lucide-react";

function formatNaira(val: number): string {
  return "₦" + Math.round(val).toLocaleString("en-NG");
}

export default function MortgageCalculatorPage() {
  const [propertyPrice, setPropertyPrice] = useState(50000000);
  const [downPayment, setDownPayment] = useState(20);
  const [interestRate, setInterestRate] = useState(18);
  const [tenure, setTenure] = useState(15);

  const loanAmount = propertyPrice * (1 - downPayment / 100);
  const monthlyRate = interestRate / 100 / 12;
  const numPayments = tenure * 12;

  const monthlyPayment =
    monthlyRate > 0
      ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
        (Math.pow(1 + monthlyRate, numPayments) - 1)
      : loanAmount / numPayments;

  const totalPayment = monthlyPayment * numPayments;
  const totalInterest = totalPayment - loanAmount;

  const reset = useCallback(() => {
    setPropertyPrice(50000000);
    setDownPayment(20);
    setInterestRate(18);
    setTenure(15);
  }, []);

  const SliderInput = ({
    label,
    value,
    min,
    max,
    step,
    onChange,
    displayValue,
  }: {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    onChange: (v: number) => void;
    displayValue: string;
  }) => (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-3">
        <label
          className="text-xs tracking-widest uppercase"
          style={{ color: "rgba(237,237,234,0.55)", fontFamily: "var(--font-dm-sans), sans-serif" }}
        >
          {label}
        </label>
        <span
          className="text-lg font-light"
          style={{ color: "#C9A84C", fontFamily: "var(--font-cormorant), Georgia, serif" }}
        >
          {displayValue}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1 appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, #C9A84C 0%, #C9A84C ${((value - min) / (max - min)) * 100}%, #2E2E2E ${((value - min) / (max - min)) * 100}%, #2E2E2E 100%)`,
          outline: "none",
          accentColor: "#C9A84C",
        }}
      />
      <div
        className="flex justify-between mt-1 text-xs"
        style={{ color: "rgba(237,237,234,0.3)", fontFamily: "var(--font-dm-sans), sans-serif" }}
      >
        <span>
          {typeof min === "number" && min > 1000000
            ? formatNaira(min)
            : `${min}${label.includes("Rate") || label.includes("Payment") ? "%" : label.includes("Tenure") ? " yrs" : ""}`}
        </span>
        <span>
          {typeof max === "number" && max > 1000000
            ? formatNaira(max)
            : `${max}${label.includes("Rate") || label.includes("Payment") ? "%" : label.includes("Tenure") ? " yrs" : ""}`}
        </span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: "#1A1A1A" }}>
      {/* Header */}
      <div
        className="py-16 lg:py-24"
        style={{ backgroundColor: "#111111", borderBottom: "1px solid #2E2E2E" }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="section-subheading">Tools and Resources</p>
          <h1 className="section-heading mb-4">Mortgage Calculator</h1>
          <p
            className="text-sm leading-relaxed max-w-2xl"
            style={{
              color: "rgba(237,237,234,0.6)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            Use this calculator to estimate your monthly mortgage repayment in
            Naira. Input the property price, your down payment, interest rate
            and loan tenure to see your monthly cost.
          </p>
        </div>
      </div>

      {/* Calculator */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Inputs */}
          <ScrollReveal>
            <div
              className="p-8 lg:p-10"
              style={{
                backgroundColor: "#242424",
                border: "1px solid #2E2E2E",
              }}
            >
              <div className="flex items-center justify-between mb-8">
                <h2
                  className="text-2xl font-light text-off-white"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                >
                  Adjust the figures
                </h2>
                <button
                  onClick={reset}
                  className="flex items-center gap-1.5 text-xs transition-colors"
                  style={{ color: "rgba(237,237,234,0.4)", fontFamily: "var(--font-dm-sans)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A84C")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(237,237,234,0.4)")}
                >
                  <RefreshCw size={12} />
                  Reset
                </button>
              </div>

              <SliderInput
                label="Property Price"
                value={propertyPrice}
                min={5000000}
                max={1000000000}
                step={5000000}
                onChange={setPropertyPrice}
                displayValue={formatNaira(propertyPrice)}
              />
              <SliderInput
                label="Down Payment"
                value={downPayment}
                min={10}
                max={50}
                step={5}
                onChange={setDownPayment}
                displayValue={`${downPayment}%  (${formatNaira(propertyPrice * downPayment / 100)})`}
              />
              <SliderInput
                label="Interest Rate (per annum)"
                value={interestRate}
                min={5}
                max={30}
                step={0.5}
                onChange={setInterestRate}
                displayValue={`${interestRate}%`}
              />
              <SliderInput
                label="Loan Tenure"
                value={tenure}
                min={1}
                max={25}
                step={1}
                onChange={setTenure}
                displayValue={`${tenure} year${tenure !== 1 ? "s" : ""}`}
              />

              {/* Direct inputs */}
              <div className="grid grid-cols-2 gap-4 mt-4 pt-6" style={{ borderTop: "1px solid #2E2E2E" }}>
                <div>
                  <label className="input-label">Property Price (₦)</label>
                  <input
                    type="number"
                    value={propertyPrice}
                    onChange={(e) => setPropertyPrice(Math.max(0, Number(e.target.value)))}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="input-label">Interest Rate (%)</label>
                  <input
                    type="number"
                    value={interestRate}
                    step={0.1}
                    onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))}
                    className="input-field"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Results */}
          <ScrollReveal delay={150}>
            <div className="space-y-4">
              {/* Monthly payment highlight */}
              <div
                className="p-8 text-center"
                style={{
                  backgroundColor: "#242424",
                  border: "2px solid #C9A84C",
                }}
              >
                <div className="flex justify-center mb-4">
                  <div
                    className="w-14 h-14 flex items-center justify-center"
                    style={{ backgroundColor: "#C9A84C", color: "#1A1A1A" }}
                  >
                    <Calculator size={24} />
                  </div>
                </div>
                <p
                  className="text-xs tracking-widest uppercase mb-2"
                  style={{ color: "rgba(237,237,234,0.5)", fontFamily: "var(--font-dm-sans)" }}
                >
                  Estimated Monthly Payment
                </p>
                <p
                  className="text-5xl font-light"
                  style={{
                    fontFamily: "var(--font-cormorant), Georgia, serif",
                    color: "#C9A84C",
                  }}
                >
                  {formatNaira(monthlyPayment)}
                </p>
                <p
                  className="text-xs mt-2"
                  style={{ color: "rgba(237,237,234,0.4)", fontFamily: "var(--font-dm-sans)" }}
                >
                  per month for {tenure} year{tenure !== 1 ? "s" : ""}
                </p>
              </div>

              {/* Breakdown */}
              <div
                className="p-6 space-y-4"
                style={{ backgroundColor: "#242424", border: "1px solid #2E2E2E" }}
              >
                {[
                  { label: "Property Price", value: formatNaira(propertyPrice) },
                  { label: `Down Payment (${downPayment}%)`, value: formatNaira(propertyPrice * downPayment / 100) },
                  { label: "Loan Amount", value: formatNaira(loanAmount) },
                  { label: "Total Interest Paid", value: formatNaira(totalInterest) },
                  { label: "Total Amount Repaid", value: formatNaira(totalPayment + propertyPrice * downPayment / 100) },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between items-center py-2" style={{ borderBottom: "1px solid #2E2E2E" }}>
                    <span
                      className="text-sm"
                      style={{ color: "rgba(237,237,234,0.55)", fontFamily: "var(--font-dm-sans)" }}
                    >
                      {row.label}
                    </span>
                    <span
                      className="text-sm font-medium"
                      style={{ color: "#EDEDEA", fontFamily: "var(--font-dm-sans)" }}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Disclaimer */}
              <div
                className="p-4 flex gap-3"
                style={{ backgroundColor: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.2)" }}
              >
                <TrendingDown size={15} className="shrink-0 mt-0.5" style={{ color: "#C9A84C" }} />
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "rgba(237,237,234,0.5)", fontFamily: "var(--font-dm-sans)" }}
                >
                  This calculator is for guidance only. Actual mortgage terms
                  depend on your lender, credit profile and the type of property
                  being purchased. Speak to a Fred Realtors agent for a referral
                  to mortgage advisors we work with.
                </p>
              </div>

              <a
                href="https://wa.me/2348080700078?text=Hello%20Fred%20Realtors%2C%20I%20would%20like%20to%20discuss%20mortgage%20financing%20options."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold block text-center"
              >
                Speak to an Agent About Financing
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
