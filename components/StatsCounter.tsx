"use client";

import { useEffect, useRef, useState } from "react";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

interface StatsCounterProps {
  stats: StatItem[];
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsCounter({ stats }: StatsCounterProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-px"
      style={{ backgroundColor: "#2E2E2E" }}
    >
      {stats.map((stat, i) => (
        <div
          key={i}
          className="flex flex-col items-center justify-center py-12 px-6 text-center"
          style={{ backgroundColor: "#1A1A1A" }}
        >
          <span
            className="text-4xl lg:text-5xl font-light mb-2"
            style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              color: "#C9A84C",
            }}
          >
            <Counter value={stat.value} suffix={stat.suffix} />
          </span>
          <span
            className="text-xs tracking-[0.15em] uppercase"
            style={{
              color: "rgba(237,237,234,0.55)",
              fontFamily: "var(--font-dm-sans), sans-serif",
            }}
          >
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
