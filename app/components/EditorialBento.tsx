"use client";
import { useState } from "react";
import Link from "next/link";

// Kitchen style categories — each with real Unsplash photo
const STYLES = [
  {
    id: "island",
    title: "Island Kitchens",
    tag: "Most popular in 2025",
    desc: "Statement islands with waterfall quartz, integrated seating and hidden storage beneath.",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=85",
    span: "large", // takes 2/3 width
  },
  {
    id: "handleless",
    title: "Handleless",
    tag: "Clean line design",
    desc: "Push-to-open Blum Aventos. Zero visible hardware. Maximum visual calm.",
    img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=85",
    span: "small",
  },
  {
    id: "dark",
    title: "Dark Luxury",
    tag: "Trending — 2025",
    desc: "Charcoal and matte black cabinetry with brass or gunmetal accents.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=85",
    span: "small",
  },
  {
    id: "smart",
    title: "Smart Integration",
    tag: "Tech-forward",
    desc: "Built-in screens, sensor faucets, LED zones and appliance charging drawers.",
    img: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=900&q=85",
    span: "large",
  },
];

export default function EditorialBento() {
  const [hovered, setHovered] = useState<string | null>(null);

  // Layout: row1 = [large(2/3), small(1/3)], row2 = [small(1/3), large(2/3)]
  const row1 = [STYLES[0], STYLES[1]];
  const row2 = [STYLES[2], STYLES[3]];

  const Card = ({ s, reverse }: { s: typeof STYLES[0]; reverse?: boolean }) => (
    <div
      onMouseEnter={() => setHovered(s.id)}
      onMouseLeave={() => setHovered(null)}
      style={{
        flex: s.span === "large" ? "0 0 63%" : "0 0 35%",
        borderRadius: 20,
        overflow: "hidden",
        position: "relative",
        cursor: "pointer",
        border: "1px solid rgba(201,169,110,0.1)",
      }}
    >
      {/* Image */}
      <div style={{
        height: s.span === "large" ? 460 : 460,
        backgroundImage: `url(${s.img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transform: hovered === s.id ? "scale(1.04)" : "scale(1)",
        transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
        willChange: "transform",
      }} />

      {/* Overlay gradient */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 60%)",
        pointerEvents: "none",
      }} />

      {/* Content */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        padding: "28px 32px",
        transform: hovered === s.id ? "translateY(-8px)" : "translateY(0)",
        transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
      }}>
        <div style={{
          display: "inline-block",
          fontFamily: "var(--sans)", fontWeight: 400,
          fontSize: "0.6rem", letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "var(--gold)",
          border: "1px solid rgba(201,169,110,0.3)",
          padding: "4px 10px", borderRadius: 20,
          marginBottom: 12,
        }}>{s.tag}</div>

        <h3 style={{
          fontFamily: "var(--serif)", fontWeight: 300,
          fontSize: s.span === "large"
            ? "clamp(1.8rem,3vw,2.8rem)"
            : "clamp(1.5rem,2.5vw,2rem)",
          lineHeight: 1.1, letterSpacing: "-0.01em",
          color: "var(--platinum)",
          marginBottom: 10,
        }}>{s.title}</h3>

        <p style={{
          fontFamily: "var(--sans)", fontWeight: 300,
          fontSize: "0.875rem", lineHeight: 1.6,
          color: "rgba(245,243,240,0.65)",
          maxWidth: 340,
          opacity: hovered === s.id ? 1 : 0,
          transform: hovered === s.id ? "translateY(0)" : "translateY(8px)",
          transition: "opacity 0.4s ease, transform 0.4s ease",
        }}>{s.desc}</p>
      </div>
    </div>
  );

  return (
    <section style={{ background: "var(--ink)", padding: "120px 0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <div style={{ marginBottom: 60 }}>
          <div style={{
            fontFamily: "var(--sans)", fontWeight: 400,
            fontSize: "0.65rem", letterSpacing: "0.4em",
            textTransform: "uppercase", color: "var(--gold)", marginBottom: 16,
          }}>Kitchen Styles</div>
          <h2 style={{
            fontFamily: "var(--serif)", fontWeight: 300,
            fontSize: "clamp(2.5rem,5vw,4rem)",
            lineHeight: 1.05, letterSpacing: "-0.02em",
            color: "var(--platinum)", maxWidth: 680,
          }}>
            Every kitchen is a<br />
            <em style={{ fontStyle: "italic", color: "var(--gold)" }}>design statement.</em>
          </h2>
        </div>

        {/* Row 1 */}
        <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
          {row1.map((s) => <Card key={s.id} s={s} />)}
        </div>

        {/* Row 2 — reversed layout */}
        <div style={{ display: "flex", gap: 16, flexDirection: "row-reverse" }}>
          {row2.map((s) => <Card key={s.id} s={s} reverse />)}
        </div>

        {/* CTA link */}
        <div style={{ textAlign: "center", marginTop: 56 }}>
          <Link href="/portfolio" style={{
            fontFamily: "var(--sans)", fontWeight: 400,
            fontSize: "0.8125rem", letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--gold)",
            borderBottom: "1px solid rgba(201,169,110,0.4)",
            paddingBottom: 4,
            transition: "border-color 0.3s ease",
          }}>
            View All Projects →
          </Link>
        </div>
      </div>
    </section>
  );
}
