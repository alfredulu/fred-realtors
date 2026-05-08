import StatsCounter from "@/components/StatsCounter";

const stats = [
  { value: 850, suffix: "+", label: "Properties Listed" },
  { value: 1200, suffix: "+", label: "Clients Served" },
  { value: 12, suffix: "", label: "Years Active" },
  { value: 15, suffix: "", label: "Areas Covered" },
];

export default function StatsBar() {
  return (
    <section>
      <StatsCounter stats={stats} />
    </section>
  );
}
