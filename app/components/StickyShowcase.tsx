"use client";
import { useRef, useEffect, useState } from "react";

const PANELS = [
  {
    n: "01",
    title: "German Hardware",
    body: "Every hinge, runner and lift system is Blum — Austria's finest. 100,000-cycle tested, 10-year warranty on all mechanisms.",
    spec: "Blum Aventos HL / HF / HS",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80",
  },
  {
    n: "02",
    title: "Surface Mastery",
    body: "Calacatta quartz, Carrara marble, lacquered MDF and engineered stone. We supply and install only certified materials with lifetime guarantees.",
    spec: "Quartz · Stone · Lacquer · Veneer",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
  },
  {
    n: "03",
    title: "Precision Build",
    body: "CNC-cut marine-ply carcasses, laser-level installation, ±0.5mm tolerances. We build like a watch manufacturer, not a carpenter.",
    spec: "Marine Ply · CNC · ±0.5mm tolerance",
    img: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=900&q=80",
  },
];

export default function StickyShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activePanel, setActivePanel] = useState(0);
  const [panelProg, setPanelProg] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current; if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const p = total > 0 ? Math.max(0, Math.min(scrolled / total, 1)) : 0;

      const raw = p * PANELS.length;
      const idx = Math.min(Math.floor(raw), PANELS.length - 1);
      const pp  = raw - idx;
      setActivePanel(idx);
      setPanelProg(pp);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const panel = PANELS[activePanel];

  return (
    <section
      ref={sectionRef}
      style={{ height: `${PANELS.length * 100}vh`, position: "relative" }}
    >
      <div style={{
        position: "sticky", top: 0,
        height: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        overflow: "hidden",
        background: "var(--stone)",
      }}>
        {/* LEFT — sticky text block */}
        <div style={{
          display: "flex", flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px 0 10vw",
          borderRight: "1px solid rgba(201,169,110,0.1)",
        }}>
          {/* Section kicker */}
          <div style={{
            fontFamily: "var(--sans)", fontWeight: 400,
            fontSize: "0.65rem", letterSpacing: "0.4em",
            textTransform: "uppercase", color: "var(--gold)",
            marginBottom: 48,
          }}>Why Betnalal</div>

          {/* Panel number */}
          <div style={{
            fontFamily: "var(--serif)", fontWeight: 300,
            fontSize: "5rem", color: "rgba(201,169,110,0.15)",
            lineHeight: 1, marginBottom: 24,
            transition: "all 0.6s ease",
          }}>{panel.n}</div>

          {/* Title */}
          <h2 style={{
            fontFamily: "var(--serif)", fontWeight: 300,
            fontSize: "clamp(2rem,3.5vw,3rem)",
            lineHeight: 1.1, letterSpacing: "-0.02em",
            color: "var(--platinum)",
            marginBottom: 24,
            transition: "all 0.6s cubic-bezier(0.16,1,0.3,1)",
          }}>{panel.title}</h2>

          {/* Body */}
          <p style={{
            fontFamily: "var(--sans)", fontWeight: 300,
            fontSize: "1rem", lineHeight: 1.8,
            color: "rgba(245,243,240,0.6)",
            maxWidth: 400, marginBottom: 32,
          }}>{panel.body}</p>

          {/* Spec tag */}
          <div style={{
            fontFamily: "var(--sans)", fontWeight: 400,
            fontSize: "0.7rem", letterSpacing: "0.2em",
            color: "var(--gold)",
            borderTop: "1px solid rgba(201,169,110,0.2)",
            paddingTop: 20,
          }}>{panel.spec}</div>

          {/* Panel progress dots */}
          <div style={{ display: "flex", gap: 10, marginTop: 48 }}>
            {PANELS.map((_, i) => (
              <div key={i} style={{
                width: i === activePanel ? 28 : 8,
                height: 2,
                background: i === activePanel ? "var(--gold)" : "rgba(201,169,110,0.2)",
                borderRadius: 2,
                transition: "all 0.4s ease",
              }} />
            ))}
          </div>
        </div>

        {/* RIGHT — scrolling image (cross-fades between panels) */}
        <div style={{ position: "relative", overflow: "hidden" }}>
          {PANELS.map((p, i) => (
            <div key={i} style={{
              position: "absolute", inset: 0,
              backgroundImage: `url(${p.img})`,
              backgroundSize: "cover", backgroundPosition: "center",
              opacity: i === activePanel ? 1 : 0,
              transition: "opacity 0.9s cubic-bezier(0.16,1,0.3,1)",
              filter: "brightness(0.85) contrast(1.05)",
            }} />
          ))}

          {/* Subtle gold overlay */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(135deg, rgba(201,169,110,0.05) 0%, transparent 60%)",
            pointerEvents: "none",
          }} />

          {/* Vertical panel counter */}
          <div style={{
            position: "absolute", right: 32, bottom: 40,
            fontFamily: "var(--sans)", fontSize: "0.65rem",
            letterSpacing: "0.2em", color: "rgba(245,243,240,0.4)",
          }}>
            {String(activePanel + 1).padStart(2, "0")} / {String(PANELS.length).padStart(2, "0")}
          </div>
        </div>
      </div>
    </section>
  );
}
