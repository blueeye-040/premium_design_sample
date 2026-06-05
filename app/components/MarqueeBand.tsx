"use client";

const ITEMS = [
  "Modular Kitchen Design",
  "German Blum Hardware",
  "Handleless Profiles",
  "Quartz & Stone Surfaces",
  "Integrated LED Lighting",
  "Smart Appliance Integration",
  "Soft-Close Mechanisms",
  "Custom Island Design",
];

export default function MarqueeBand() {
  const text = [...ITEMS, ...ITEMS].join("  ·  ");

  return (
    <div style={{
      background: "var(--gold)",
      overflow: "hidden",
      height: 48,
      display: "flex",
      alignItems: "center",
      position: "relative",
    }}>
      <div style={{
        display: "flex",
        animation: "marquee 28s linear infinite",
        whiteSpace: "nowrap",
        willChange: "transform",
      }}>
        {[0, 1].map((rep) => (
          <span key={rep} style={{
            fontFamily: "var(--sans)",
            fontWeight: 400,
            fontSize: "0.6875rem",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "var(--ink)",
            paddingRight: 60,
          }}>
            {ITEMS.map((item, i) => (
              <span key={i}>
                {item}
                <span style={{ margin: "0 28px", opacity: 0.4 }}>·</span>
              </span>
            ))}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
