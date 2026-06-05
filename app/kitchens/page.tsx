"use client";
import { useState } from "react";
import { PageHero, Reveal, SectionTitle, Footer } from "../components/UI";
import ParallaxCTA from "../components/ParallaxCTA";

const STYLES = [
  {
    id: "island",
    label: "Island Kitchens",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=85",
    specs: ["Waterfall quartz countertop", "4–6m island lengths", "Integrated seating", "Hidden storage", "Statement pendant lighting"],
    desc: "The centrepiece kitchen. A sculptural island that anchors your open-plan space and transforms how you cook, entertain, and live.",
  },
  {
    id: "handleless",
    label: "Handleless",
    img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85",
    specs: ["Blum Aventos push-to-open", "Gola profile rail system", "Integrated edge LED", "Soft-close on every drawer", "Zero-profile toe-kick"],
    desc: "Maximum visual calm. Handle-less design eliminates clutter and creates a seamless surface — the preferred choice of architects worldwide.",
  },
  {
    id: "dark",
    label: "Dark Luxury",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85",
    specs: ["Matte charcoal lacquer", "Brushed brass accents", "Gunmetal fixtures", "Smoked glass panels", "Dramatic undercabinet lighting"],
    desc: "Drama, depth, and sophistication. Dark cabinetry with brass or gunmetal hardware — a bold statement that gets better as it ages.",
  },
  {
    id: "smart",
    label: "Smart Kitchens",
    img: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=900&q=85",
    specs: ["Sensor-activated faucets", "Built-in charging drawers", "3-zone LED lighting system", "App-controlled ventilation", "Integrated smart display"],
    desc: "Tech-forward design. Sensor faucets, hidden charging points, app-controlled lighting zones — your kitchen, intelligently engineered.",
  },
];

const PROCESS = [
  { n: "01", title: "Design Session", body: "We visit your home, take exact measurements and discuss your cooking habits, aesthetic and budget. Free of charge, no obligation." },
  { n: "02", title: "3D Renders", body: "Your kitchen in photorealistic 3D. Walk through the design virtually, try different finishes and layouts before a single cut is made." },
  { n: "03", title: "Material Selection", body: "Choose from our curated library of 200+ finishes — quartz, stone, lacquer, veneer. We bring the samples to you." },
  { n: "04", title: "CNC Manufacture", body: "Every cabinet is CNC-cut in our factory to ±0.5mm tolerance. Marine-ply carcasses, German hardware fitted before delivery." },
  { n: "05", title: "Precision Install", body: "Our dedicated installation team works to a timetable. Laser-levelled, sealed, and handed over spotless — typically in 3–5 days." },
  { n: "06", title: "Lifetime Support", body: "10-year warranty on all hardware. We return for any adjustments, and your dedicated designer remains your contact forever." },
];

export default function KitchensPage() {
  const [active, setActive] = useState("island");
  const panel = STYLES.find((s) => s.id === active)!;

  return (
    <div style={{ background: "var(--ink)" }}>
      <PageHero
        kicker="Kitchen Design"
        title="Precision-built.<br/>Beautifully designed."
        sub="Every Betnalal kitchen is custom-designed around your space, your cooking style, and the way light moves through your home."
      />

      {/* ── Style selector ── */}
      <section style={{ background: "var(--ink)", padding: "0 0 120px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
          {/* Tabs */}
          <div style={{
            display: "flex", gap: 0,
            borderBottom: "1px solid rgba(201,169,110,0.1)",
            marginBottom: 64,
          }}>
            {STYLES.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                style={{
                  fontFamily: "var(--sans)", fontWeight: 400,
                  fontSize: "0.8125rem", letterSpacing: "0.06em",
                  padding: "16px 28px",
                  color: active === s.id ? "var(--gold)" : "rgba(245,243,240,0.35)",
                  background: "none",
                  borderBottom: active === s.id ? "2px solid var(--gold)" : "2px solid transparent",
                  marginBottom: -1,
                  transition: "color 0.3s ease, border-color 0.3s ease",
                  whiteSpace: "nowrap",
                }}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Active panel — 2 col */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "center",
          }}>
            {/* Image */}
            <div style={{
              borderRadius: 20, overflow: "hidden",
              height: 520, border: "1px solid rgba(201,169,110,0.08)",
            }}>
              {/* We key on active to re-animate */}
              <div
                key={active}
                style={{
                  height: "100%",
                  backgroundImage: `url(${panel.img})`,
                  backgroundSize: "cover", backgroundPosition: "center",
                  animation: "zoomIn 8s ease forwards",
                }}
              />
            </div>

            {/* Text */}
            <div key={`txt-${active}`} style={{ animation: "fadeUp 0.5s ease both" }}>
              <h2 style={{
                fontFamily: "var(--serif)", fontWeight: 300,
                fontSize: "clamp(2rem,3.5vw,3rem)",
                letterSpacing: "-0.02em", lineHeight: 1.1,
                color: "var(--platinum)", marginBottom: 24,
              }}>{panel.label}</h2>

              <p style={{
                fontFamily: "var(--sans)", fontWeight: 300,
                fontSize: "1rem", lineHeight: 1.8,
                color: "rgba(245,243,240,0.55)", marginBottom: 40,
              }}>{panel.desc}</p>

              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
                {panel.specs.map((spec) => (
                  <li key={spec} style={{
                    display: "flex", alignItems: "center", gap: 12,
                    fontFamily: "var(--sans)", fontWeight: 300,
                    fontSize: "0.875rem",
                    color: "rgba(245,243,240,0.7)",
                  }}>
                    <span style={{
                      width: 20, height: 1,
                      background: "var(--gold)",
                      flexShrink: 0,
                    }} />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes zoomIn {
            from { transform: scale(1); }
            to   { transform: scale(1.06); }
          }
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(20px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>

      {/* ── Process timeline ── */}
      <section id="process" style={{
        background: "var(--stone)",
        padding: "120px 0",
        borderTop: "1px solid rgba(201,169,110,0.08)",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
          <SectionTitle
            kicker="Our process"
            title="Six steps from<br/><em style='font-style:italic;color:var(--gold)'>idea to installed.</em>"
            light maxW={640}
          />
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            border: "1px solid rgba(201,169,110,0.08)",
            borderRadius: 20, overflow: "hidden",
          }}>
            {PROCESS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.07}>
                <div style={{
                  padding: 40,
                  background: "var(--stone2)",
                  borderRight: "1px solid rgba(201,169,110,0.08)",
                  borderBottom: "1px solid rgba(201,169,110,0.08)",
                  height: "100%",
                  transition: "background 0.3s ease",
                }}>
                  <div style={{
                    fontFamily: "var(--serif)", fontWeight: 300,
                    fontSize: "3rem", color: "rgba(201,169,110,0.15)",
                    lineHeight: 1, marginBottom: 20,
                  }}>{step.n}</div>
                  <h3 style={{
                    fontFamily: "var(--serif)", fontWeight: 400,
                    fontSize: "1.4rem", letterSpacing: "-0.01em",
                    color: "var(--platinum)", marginBottom: 14,
                  }}>{step.title}</h3>
                  <p style={{
                    fontFamily: "var(--sans)", fontWeight: 300,
                    fontSize: "0.875rem", lineHeight: 1.75,
                    color: "rgba(245,243,240,0.45)",
                  }}>{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ParallaxCTA />
      <Footer />
    </div>
  );
}
