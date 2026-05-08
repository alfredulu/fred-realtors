import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: "#1A1A1A" }}
    >
      {/* Gold accent line */}
      <div
        className="w-16 h-px mb-10"
        style={{ backgroundColor: "#C9A84C" }}
      />

      <p
        className="text-xs tracking-[0.3em] uppercase mb-4"
        style={{ color: "#C9A84C", fontFamily: "var(--font-dm-sans), sans-serif" }}
      >
        404
      </p>

      <h1
        className="mb-6"
        style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          fontWeight: 300,
          color: "#EDEDEA",
          lineHeight: 1.1,
        }}
      >
        This page does not exist.
      </h1>

      <p
        className="text-sm leading-relaxed mb-10 max-w-sm"
        style={{
          color: "rgba(237,237,234,0.5)",
          fontFamily: "var(--font-dm-sans), sans-serif",
        }}
      >
        The page you are looking for has been moved, deleted or never existed.
        Go back to the homepage and start from there.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <Link href="/" className="btn-gold">
          Back to Homepage
        </Link>
        <Link href="/properties" className="btn-outline">
          Browse Properties
        </Link>
      </div>

      <div
        className="w-16 h-px mt-10"
        style={{ backgroundColor: "#C9A84C", opacity: 0.3 }}
      />
    </div>
  );
}
