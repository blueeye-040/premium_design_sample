"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";

// ── Reveal animation wrapper ─────────────────────────────────────────────────
export function Reveal({
  children,
  delay = 0,
  y = 32,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVis(true),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s,
                     transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ── Section title ─────────────────────────────────────────────────────────────
export function SectionTitle({
  kicker,
  title,
  light,
  maxW = 700,
}: {
  kicker: string;
  title: string;
  light?: boolean;
  maxW?: number;
}) {
  return (
    <Reveal>
      <div style={{ marginBottom: 56 }}>
        <div style={{
          fontFamily: "var(--sans)", fontWeight: 400,
          fontSize: "0.65rem", letterSpacing: "0.4em",
          textTransform: "uppercase",
          color: "var(--gold)", marginBottom: 18,
        }}>
          {kicker}
        </div>
        <h2
          dangerouslySetInnerHTML={{ __html: title }}
          style={{
            fontFamily: "var(--serif)", fontWeight: 300,
            fontSize: "clamp(2rem,4.5vw,3.5rem)",
            lineHeight: 1.08, letterSpacing: "-0.02em",
            color: light ? "var(--platinum)" : "var(--stone)",
            maxWidth: maxW,
          }}
        />
      </div>
    </Reveal>
  );
}

// ── Page hero (inner pages) ───────────────────────────────────────────────────
export function PageHero({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: string;
  sub?: string;
}) {
  return (
    <section style={{ background: "var(--ink)", padding: "160px 0 80px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        <Reveal>
          <div style={{
            fontFamily: "var(--sans)", fontWeight: 400,
            fontSize: "0.65rem", letterSpacing: "0.4em",
            textTransform: "uppercase", color: "var(--gold)", marginBottom: 20,
          }}>
            {kicker}
          </div>
          <h1
            dangerouslySetInnerHTML={{ __html: title }}
            style={{
              fontFamily: "var(--serif)", fontWeight: 300,
              fontSize: "clamp(3rem,7vw,6rem)",
              lineHeight: 1.0, letterSpacing: "-0.03em",
              color: "var(--platinum)", maxWidth: 900,
            }}
          />
          {sub && (
            <p style={{
              fontFamily: "var(--sans)", fontWeight: 300,
              fontSize: "1.0625rem", lineHeight: 1.75,
              color: "rgba(245,243,240,0.55)",
              maxWidth: 560, marginTop: 28,
            }}>
              {sub}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
export function Footer() {
  return (
    <footer style={{
      background: "var(--ink)",
      borderTop: "1px solid rgba(201,169,110,0.1)",
      padding: "80px 0 40px",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto", padding: "0 40px",
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr",
        gap: 64,
      }}>
        {/* Brand */}
        <div>
          <div style={{
            fontFamily: "var(--serif)", fontWeight: 400,
            fontSize: "1.8rem", letterSpacing: "0.1em",
            color: "var(--platinum)", textTransform: "uppercase", marginBottom: 16,
          }}>
            Betnalal
          </div>
          <p style={{
            fontFamily: "var(--sans)", fontWeight: 300,
            fontSize: "0.875rem", lineHeight: 1.8,
            color: "rgba(245,243,240,0.4)", maxWidth: 300,
          }}>
            Premium modular kitchen design. German hardware, precision engineering, built for life.
          </p>
          <div style={{
            marginTop: 28,
            fontFamily: "var(--sans)", fontWeight: 300,
            fontSize: "0.75rem", letterSpacing: "0.15em",
            textTransform: "uppercase", color: "var(--gold)",
            fontStyle: "italic",
          }}>
            Crafting Kitchens. Elevating Lives.
          </div>
        </div>

        {/* Nav links */}
        <div>
          <div style={{
            fontFamily: "var(--sans)", fontWeight: 400,
            fontSize: "0.6rem", letterSpacing: "0.35em",
            textTransform: "uppercase", color: "var(--gold)", marginBottom: 24,
          }}>
            Explore
          </div>
          {[
            ["Home", "/"],
            ["Kitchen Styles", "/kitchens"],
            ["Portfolio", "/portfolio"],
            ["Enquire", "/contact"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              style={{
                display: "block",
                fontFamily: "var(--sans)", fontWeight: 300,
                fontSize: "0.875rem", lineHeight: 2.4,
                color: "rgba(245,243,240,0.45)",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--platinum)")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(245,243,240,0.45)")}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div>
          <div style={{
            fontFamily: "var(--sans)", fontWeight: 400,
            fontSize: "0.6rem", letterSpacing: "0.35em",
            textTransform: "uppercase", color: "var(--gold)", marginBottom: 24,
          }}>
            Contact
          </div>
          {[
            "hello@betnalal.com",
            "+91 98765 43210",
            "Chennai, Tamil Nadu",
          ].map((line) => (
            <div key={line} style={{
              fontFamily: "var(--sans)", fontWeight: 300,
              fontSize: "0.875rem", lineHeight: 2.4,
              color: "rgba(245,243,240,0.4)",
            }}>
              {line}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        maxWidth: 1280, margin: "48px auto 0",
        padding: "24px 40px 0",
        borderTop: "1px solid rgba(201,169,110,0.08)",
        display: "flex", justifyContent: "space-between",
        flexWrap: "wrap", gap: 12,
      }}>
        <span style={{ fontFamily: "var(--sans)", fontSize: "0.7rem", color: "rgba(245,243,240,0.2)" }}>
          © 2026 Betnalal Woodcraft Pvt. Ltd. All rights reserved.
        </span>
        <span style={{ fontFamily: "var(--sans)", fontSize: "0.7rem", color: "rgba(245,243,240,0.2)" }}>
          Designed &amp; built by PentStack Technologies
        </span>
      </div>
    </footer>
  );
}
