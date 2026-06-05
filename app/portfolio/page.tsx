"use client";
import { useState } from "react";
import { PageHero, Reveal, Footer } from "../components/UI";
import ParallaxCTA from "../components/ParallaxCTA";

const FILTERS = ["All", "Island", "Handleless", "Dark", "Smart"];

const PROJECTS = [
  {
    t: "Casa Verde",
    loc: "Adyar, Chennai",
    cat: "Island",
    size: "large",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=85",
    detail: "4.8m island · Calacatta Quartz · Walnut veneer",
  },
  {
    t: "The White Edit",
    loc: "Besant Nagar, Chennai",
    cat: "Handleless",
    size: "small",
    img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=85",
    detail: "Handleless · Push-to-open · Arctic white lacquer",
  },
  {
    t: "Noir House",
    loc: "Nungambakkam, Chennai",
    cat: "Dark",
    size: "small",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=85",
    detail: "Charcoal matte · Brushed brass · Smoked glass",
  },
  {
    t: "Smart Living",
    loc: "Velachery, Chennai",
    cat: "Smart",
    size: "large",
    img: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=900&q=85",
    detail: "Full tech-integration · LED zones · Sensor faucets",
  },
  {
    t: "The Peninsula",
    loc: "Anna Nagar, Chennai",
    cat: "Island",
    size: "small",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=85",
    detail: "Peninsula island · Marble top · Brass pendants",
  },
  {
    t: "Lakeview Residence",
    loc: "OMR, Chennai",
    cat: "Handleless",
    size: "small",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=82",
    detail: "Handleless · Integrated LED · Slab door profile",
  },
];

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState<string | null>(null);
  const shown = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  return (
    <div style={{ background: "var(--ink)" }}>
      <PageHero
        kicker="Portfolio"
        title="Kitchens we&apos;ve<br/>crafted."
        sub="A selection of completed kitchen projects across Chennai. Filter by style."
      />

      <section style={{ background: "var(--ink)", padding: "0 0 140px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>

          {/* Filter tabs */}
          <div style={{
            display: "flex", gap: 8,
            marginBottom: 64, flexWrap: "wrap",
          }}>
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  fontFamily: "var(--sans)", fontWeight: 400,
                  fontSize: "0.75rem", letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  padding: "10px 22px", borderRadius: 40,
                  color: filter === f ? "var(--ink)" : "rgba(245,243,240,0.45)",
                  background: filter === f ? "var(--gold)" : "transparent",
                  border: `1px solid ${filter === f ? "var(--gold)" : "rgba(201,169,110,0.18)"}`,
                  transition: "all 0.3s ease",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Masonry-style grid */}
          <div style={{
            columns: "2", columnGap: 20,
          }}>
            {shown.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.06}>
                <div
                  onMouseEnter={() => setHovered(p.t)}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    breakInside: "avoid",
                    marginBottom: 20,
                    borderRadius: 16,
                    overflow: "hidden",
                    position: "relative",
                    cursor: "pointer",
                    border: "1px solid rgba(201,169,110,0.08)",
                  }}
                >
                  {/* Image */}
                  <div style={{
                    height: p.size === "large" ? 520 : 340,
                    backgroundImage: `url(${p.img})`,
                    backgroundSize: "cover", backgroundPosition: "center",
                    transform: hovered === p.t ? "scale(1.04)" : "scale(1)",
                    transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
                    filter: "brightness(0.85)",
                  }} />

                  {/* Gradient overlay */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 55%)",
                    pointerEvents: "none",
                  }} />

                  {/* Text */}
                  <div style={{
                    position: "absolute", bottom: 0, left: 0, right: 0,
                    padding: "24px 28px",
                    transform: hovered === p.t ? "translateY(-6px)" : "translateY(0)",
                    transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
                  }}>
                    <div style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      marginBottom: 6,
                    }}>
                      <h3 style={{
                        fontFamily: "var(--serif)", fontWeight: 300,
                        fontSize: "1.4rem", letterSpacing: "-0.01em",
                        color: "var(--platinum)",
                      }}>{p.t}</h3>
                      <span style={{
                        fontFamily: "var(--sans)", fontWeight: 400,
                        fontSize: "0.6rem", letterSpacing: "0.2em",
                        textTransform: "uppercase", color: "var(--gold)",
                        border: "1px solid rgba(201,169,110,0.3)",
                        padding: "4px 10px", borderRadius: 20,
                      }}>{p.cat}</span>
                    </div>
                    <div style={{
                      fontFamily: "var(--sans)", fontWeight: 300,
                      fontSize: "0.75rem", color: "rgba(245,243,240,0.45)",
                      marginBottom: 6,
                    }}>{p.loc}</div>
                    <div style={{
                      fontFamily: "var(--sans)", fontWeight: 300,
                      fontSize: "0.75rem", letterSpacing: "0.05em",
                      color: "rgba(245,243,240,0.3)",
                      opacity: hovered === p.t ? 1 : 0,
                      transition: "opacity 0.4s ease",
                    }}>{p.detail}</div>
                  </div>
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
