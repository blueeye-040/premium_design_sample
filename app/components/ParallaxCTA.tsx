"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";

export default function ParallaxCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const btnRef     = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState(0);
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });

  // Parallax scroll
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current; if (!el) return;
      const rect = el.getBoundingClientRect();
      setOffset(rect.top * 0.25); // subtle parallax ratio
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Magnetic button
  const onMouseMove = (e: React.MouseEvent) => {
    const btn = btnRef.current; if (!btn) return;
    const r = btn.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width  / 2);
    const y = e.clientY - (r.top  + r.height / 2);
    setBtnPos({ x: x * 0.28, y: y * 0.28 });
  };
  const onMouseLeave = () => setBtnPos({ x: 0, y: 0 });

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        height: "80vh",
        minHeight: 560,
        overflow: "hidden",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >
      {/* Parallax background */}
      <div style={{
        position: "absolute", inset: "-10%",
        backgroundImage: "url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=90)",
        backgroundSize: "cover", backgroundPosition: "center",
        transform: `translateY(${offset}px)`,
        willChange: "transform",
        filter: "brightness(0.35)",
      }} />

      {/* Gold grain texture overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at center, rgba(201,169,110,0.08) 0%, rgba(0,0,0,0) 70%)",
        pointerEvents: "none",
      }} />

      {/* Content */}
      <div style={{
        position: "relative", zIndex: 2,
        textAlign: "center", padding: "0 40px",
        maxWidth: 900,
      }}>
        <div style={{
          fontFamily: "var(--sans)", fontWeight: 400,
          fontSize: "0.65rem", letterSpacing: "0.45em",
          textTransform: "uppercase", color: "var(--gold)", marginBottom: 28,
        }}>
          Free Consultation · No Obligation
        </div>

        <h2 style={{
          fontFamily: "var(--serif)", fontWeight: 300,
          fontSize: "clamp(3rem,8vw,7rem)",
          lineHeight: 0.95, letterSpacing: "-0.02em",
          color: "var(--platinum)", marginBottom: 40,
        }}>
          Let&apos;s design<br />
          <em style={{ fontStyle: "italic", color: "var(--gold)" }}>your kitchen.</em>
        </h2>

        <p style={{
          fontFamily: "var(--sans)", fontWeight: 300,
          fontSize: "1.0625rem", lineHeight: 1.7,
          color: "rgba(245,243,240,0.55)",
          maxWidth: 460, margin: "0 auto 48px",
        }}>
          Book a free design session. We bring the 3D renders, the material samples, and the expertise to your home.
        </p>

        {/* Magnetic CTA button */}
        <div
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          style={{ display: "inline-block" }}
        >
          <Link
            ref={btnRef}
            href="/contact"
            style={{
              display: "inline-flex", alignItems: "center", gap: 12,
              fontFamily: "var(--sans)", fontWeight: 400,
              fontSize: "0.8125rem", letterSpacing: "0.1em",
              textTransform: "uppercase",
              background: "var(--gold)",
              color: "var(--ink)",
              padding: "18px 44px", borderRadius: 60,
              transform: `translate(${btnPos.x}px, ${btnPos.y}px)`,
              transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
              willChange: "transform",
              boxShadow: "0 20px 60px rgba(201,169,110,0.25)",
            }}
          >
            Book Free Consultation
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>

      {/* Bottom line */}
      <div style={{
        position: "absolute", bottom: 0, left: "10%", right: "10%",
        height: 1, background: "rgba(201,169,110,0.15)",
      }} />
    </section>
  );
}
