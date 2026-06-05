"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { label: "Kitchens", href: "/kitchens" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/kitchens#process" },
];

export default function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [prog, setProg] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProg(max > 0 ? h.scrollTop / max : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress line */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        height: 1, background: "var(--stone2)"
      }}>
        <div style={{
          height: "100%",
          width: `${prog * 100}%`,
          background: "var(--gold)",
          transition: "width 0.05s linear"
        }} />
      </div>

      <header style={{
        position: "fixed", top: 0, left: 0, right: 0,
        zIndex: 100,
        height: 64,
        display: "flex", alignItems: "center",
        transition: "background 0.5s ease, border-color 0.5s ease",
        background: scrolled ? "rgba(10,9,8,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        borderBottom: `1px solid ${scrolled ? "rgba(201,169,110,0.12)" : "transparent"}`,
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto", padding: "0 40px",
          width: "100%",
          display: "flex", alignItems: "center", justifyContent: "space-between"
        }}>
          {/* Wordmark */}
          <Link href="/" style={{ textDecoration: "none" }}>
            <span style={{
              fontFamily: "var(--serif)",
              fontWeight: 400,
              fontSize: "1.5rem",
              letterSpacing: "0.12em",
              color: "var(--platinum)",
              textTransform: "uppercase",
            }}>
              Betnalal
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: 40 }}>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} style={{
                fontFamily: "var(--sans)",
                fontWeight: 400,
                fontSize: "0.8125rem",
                letterSpacing: "0.06em",
                color: path === l.href ? "var(--gold)" : "rgba(245,243,240,0.65)",
                transition: "color 0.3s ease",
                position: "relative",
                padding: "4px 0",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "var(--platinum)")}
                onMouseLeave={e => (e.currentTarget.style.color = path === l.href ? "var(--gold)" : "rgba(245,243,240,0.65)")}
              >
                {l.label}
              </Link>
            ))}

            {/* CTA */}
            <Link href="/contact" style={{
              fontFamily: "var(--sans)",
              fontWeight: 400,
              fontSize: "0.8125rem",
              letterSpacing: "0.08em",
              color: "var(--gold)",
              border: "1px solid var(--gold-line, rgba(201,169,110,0.35))",
              padding: "9px 22px",
              borderRadius: 40,
              transition: "all 0.3s ease",
              whiteSpace: "nowrap",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "var(--gold)";
                e.currentTarget.style.color = "var(--ink)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--gold)";
              }}
            >
              Enquire
            </Link>
          </nav>
        </div>
      </header>

      {/* Mobile overlay */}
      {menuOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 300,
          background: "var(--ink)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 40
        }}>
          <button onClick={() => setMenuOpen(false)} style={{
            position: "absolute", top: 24, right: 40,
            background: "none", color: "var(--platinum)",
            fontSize: "1.5rem"
          }}>✕</button>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{
              fontFamily: "var(--serif)",
              fontSize: "2.5rem",
              color: "var(--platinum)",
              fontWeight: 300
            }}>{l.label}</Link>
          ))}
          <Link href="/contact" onClick={() => setMenuOpen(false)} style={{
            color: "var(--gold)",
            fontFamily: "var(--serif)",
            fontSize: "2.5rem",
            fontWeight: 300
          }}>Enquire</Link>
        </div>
      )}
    </>
  );
}
