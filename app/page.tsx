"use client";
import KitchenAssembly  from "./components/KitchenAssembly";
import MarqueeBand      from "./components/MarqueeBand";
import StatCounter      from "./components/StatCounter";
import EditorialBento   from "./components/EditorialBento";
import StickyShowcase   from "./components/StickyShowcase";
import ParallaxCTA      from "./components/ParallaxCTA";
import { Reveal, Footer } from "./components/UI";

export default function Home() {
  return (
    <div style={{ background: "var(--ink)" }}>

      {/* 1 ── Cinematic hero: 5 kitchen scenes with callouts */}
      <KitchenAssembly />

      {/* 2 ── Marquee ticker */}
      <MarqueeBand />

      {/* 3 ── Statement paragraph */}
      <section style={{ background: "var(--ink)", padding: "140px 0" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
          <Reveal>
            <p style={{
              fontFamily: "var(--serif)", fontWeight: 300,
              fontSize: "clamp(1.8rem,4.5vw,3.5rem)",
              lineHeight: 1.2, letterSpacing: "-0.015em",
              color: "var(--platinum)",
              maxWidth: 1000,
            }}>
              We design kitchens the way architects design buildings —<br />
              <span style={{ color: "rgba(245,243,240,0.35)" }}>
                around how you cook, how you entertain, how the light falls.
              </span>{" "}
              Then we build them to outlast everything else in your home.
            </p>
          </Reveal>

          {/* Inline gold rule */}
          <div style={{
            width: 80, height: 1,
            background: "var(--gold)",
            marginTop: 56,
          }} />
        </div>
      </section>

      {/* 4 ── Animated stat counters */}
      <StatCounter />

      {/* 5 ── Editorial bento — kitchen styles */}
      <EditorialBento />

      {/* 6 ── Sticky showcase — why Betnalal */}
      <StickyShowcase />

      {/* 7 ── Featured project strip */}
      <section style={{
        background: "var(--ink)",
        padding: "140px 0",
        borderTop: "1px solid rgba(201,169,110,0.08)",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
          <Reveal>
            <div style={{ marginBottom: 48 }}>
              <div style={{
                fontFamily: "var(--sans)", fontWeight: 400,
                fontSize: "0.65rem", letterSpacing: "0.4em",
                textTransform: "uppercase", color: "var(--gold)", marginBottom: 14,
              }}>
                Featured Project
              </div>
              <h2 style={{
                fontFamily: "var(--serif)", fontWeight: 300,
                fontSize: "clamp(2rem,4vw,3rem)",
                letterSpacing: "-0.02em", lineHeight: 1.1,
                color: "var(--platinum)",
              }}>
                Casa Verde, Chennai
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div style={{
              position: "relative",
              borderRadius: 20,
              overflow: "hidden",
              height: "min(65vh, 680px)",
              border: "1px solid rgba(201,169,110,0.1)",
            }}>
              <div style={{
                position: "absolute", inset: 0,
                backgroundImage: "url(https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1920&q=90)",
                backgroundSize: "cover", backgroundPosition: "center",
                filter: "brightness(0.8)",
              }} />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)",
              }} />
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                display: "flex", justifyContent: "space-between", alignItems: "flex-end",
                padding: 40,
              }}>
                <div>
                  <div style={{
                    fontFamily: "var(--sans)", fontWeight: 300,
                    fontSize: "0.8125rem", color: "rgba(245,243,240,0.55)", marginBottom: 8,
                  }}>
                    Handleless island kitchen · Calacatta Quartz · Warm Walnut veneer
                  </div>
                  <div style={{
                    fontFamily: "var(--serif)", fontWeight: 300,
                    fontSize: "clamp(1.5rem,3vw,2.5rem)",
                    color: "var(--platinum)", letterSpacing: "-0.02em",
                  }}>
                    4.8m island. Zero visible hardware.
                  </div>
                </div>
                <div style={{
                  display: "flex", gap: 8,
                  fontFamily: "var(--sans)", fontSize: "0.7rem",
                  letterSpacing: "0.2em", textTransform: "uppercase",
                }}>
                  {["Kitchen", "Island", "Handleless", "Quartz"].map((tag) => (
                    <span key={tag} style={{
                      background: "rgba(201,169,110,0.12)",
                      border: "1px solid rgba(201,169,110,0.25)",
                      color: "var(--gold)",
                      padding: "6px 12px", borderRadius: 20,
                    }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8 ── Parallax CTA with magnetic button */}
      <ParallaxCTA />

      {/* 9 ── Footer */}
      <Footer />
    </div>
  );
}
