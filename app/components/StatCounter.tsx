"use client";
import { useRef, useEffect, useState } from "react";

const STATS = [
  { value: 140, suffix: "+", label: "Kitchens Delivered" },
  { value: 12,  suffix: "",  label: "Years of Craft" },
  { value: 4.9, suffix: "★", label: "Client Rating" },
  { value: 6,   suffix: "wk", label: "Design to Install" },
];

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) setStarted(true);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const isDecimal = !Number.isInteger(value);
    const duration = 1600;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 4);
      const current = isDecimal
        ? parseFloat((ease * value).toFixed(1))
        : Math.round(ease * value);
      setCount(current);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started, value]);

  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <div style={{
        fontFamily: "var(--serif)",
        fontWeight: 300,
        fontSize: "clamp(3.5rem,6vw,5.5rem)",
        lineHeight: 1,
        color: "var(--platinum)",
        letterSpacing: "-0.02em",
      }}>
        {count}{suffix}
      </div>
      <div style={{
        fontFamily: "var(--sans)",
        fontWeight: 300,
        fontSize: "0.75rem",
        letterSpacing: "0.25em",
        textTransform: "uppercase",
        color: "var(--muted, #7a7570)",
        marginTop: 14,
      }}>
        {label}
      </div>
    </div>
  );
}

export default function StatCounter() {
  return (
    <section style={{
      background: "var(--stone)",
      padding: "100px 0",
      borderTop: "1px solid rgba(201,169,110,0.1)",
      borderBottom: "1px solid rgba(201,169,110,0.1)",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto", padding: "0 40px",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 40,
      }}>
        {STATS.map((s) => (
          <Counter key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
