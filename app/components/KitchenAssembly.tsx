"use client";
import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";

// ─── FRAME CONFIG ─────────────────────────────────────────────────────────────
const FRAME_COUNT = 180;
const FRAME_PATH  = (n: number) =>
  `/frames/kitchen_${String(n).padStart(4, "0")}.jpg`;

// ─── SCENE TEXT — one per group of ~36 frames (5 scenes × 36 = 180) ──────────
const SCENES = [
  {
    range: [0, 35],
    kicker: "Premium Modular Kitchen",
    headline: "Kitchens Where\nYou Serve Love.",
    sub: "Precision-engineered. German hardware. Built for a lifetime.",
    cta: "Get Free Quote",
    align: "left" as const,
  },
  {
    range: [36, 71],
    kicker: "Design That Breathes",
    headline: "More Space.\nMore Energy.",
    sub: "Handleless profiles, integrated lighting, and seamless surfaces that make every morning effortless.",
    cta: "Explore Styles",
    align: "left" as const,
  },
  {
    range: [72, 107],
    kicker: "Signature Island Kitchens",
    headline: "The Island\nIs Everything.",
    sub: "Waterfall quartz, 8mm mitre joints, custom overhang seating. The centrepiece your home deserves.",
    cta: "View Portfolio",
    align: "right" as const,
  },
  {
    range: [108, 143],
    kicker: "German Hardware · Blum Certified",
    headline: "Built to\nPerfection.",
    sub: "100,000-cycle tested hinges. Soft-close on every drawer. Push-to-open Aventos lift systems.",
    cta: "Our Process",
    align: "left" as const,
  },
  {
    range: [144, 179],
    kicker: "Your Kitchen Awaits",
    headline: "Crafted for\nYour Life.",
    sub: "Free design consultation. 3D renders in 72 hours. Installed in 6 weeks.",
    cta: "Book Consultation",
    align: "center" as const,
  },
];

const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function KitchenAssembly() {
  const wrapRef    = useRef<HTMLDivElement>(null);
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const imagesRef  = useRef<(HTMLImageElement | null)[]>([]);
  const loadedRef  = useRef<boolean[]>([]);
  const rafRef     = useRef<number>(0);

  const [loadPct,      setLoadPct]      = useState(0);
  const [fullyLoaded,  setFullyLoaded]  = useState(false);
  const [activeScene,  setActiveScene]  = useState(0);
  const [globProg,     setGlobProg]     = useState(0);
  const [textVisible,  setTextVisible]  = useState(true);
  const [frameIndex,   setFrameIndex]   = useState(0);

  // ── Preload frames in batches ─────────────────────────────────────────────
  useEffect(() => {
    imagesRef.current = Array(FRAME_COUNT).fill(null);
    loadedRef.current = Array(FRAME_COUNT).fill(false);
    let loadedCount = 0;

    // Draw frame 0 immediately when first image loads
    let firstDrawn = false;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i + 1);
      img.onload = () => {
        imagesRef.current[i] = img;
        loadedRef.current[i] = true;
        loadedCount++;
        setLoadPct(Math.round((loadedCount / FRAME_COUNT) * 100));

        if (!firstDrawn && i === 0) {
          firstDrawn = true;
          const c = canvasRef.current;
          if (c) {
            const ctx = c.getContext("2d");
            if (ctx) ctx.drawImage(img, 0, 0, c.width, c.height);
          }
        }

        if (loadedCount === FRAME_COUNT) setFullyLoaded(true);
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) setFullyLoaded(true);
      };
      imagesRef.current[i] = img;
    }
  }, []);

  // ── Canvas resize ─────────────────────────────────────────────────────────
  useEffect(() => {
    const resize = () => {
      const c = canvasRef.current; if (!c) return;
      c.width  = window.innerWidth;
      c.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // ── Draw a specific frame ─────────────────────────────────────────────────
  const drawFrame = useCallback((idx: number) => {
    const c = canvasRef.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    const img = imagesRef.current[idx];
    if (!img || !img.naturalWidth) return;

    const W = c.width, H = c.height;
    const sc = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const sw = img.naturalWidth  * sc;
    const sh = img.naturalHeight * sc;
    const dx = (W - sw) / 2;
    const dy = (H - sh) / 2;

    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(img, dx, dy, sw, sh);

    // Cinematic overlay: vignette
    const vgrad = ctx.createRadialGradient(W/2, H/2, H*0.25, W/2, H/2, H*0.8);
    vgrad.addColorStop(0, "rgba(0,0,0,0.1)");
    vgrad.addColorStop(1, "rgba(0,0,0,0.62)");
    ctx.fillStyle = vgrad;
    ctx.fillRect(0, 0, W, H);

    // Bottom gradient (text safety)
    const bgrad = ctx.createLinearGradient(0, H * 0.5, 0, H);
    bgrad.addColorStop(0, "rgba(0,0,0,0)");
    bgrad.addColorStop(1, "rgba(0,0,0,0.5)");
    ctx.fillStyle = bgrad;
    ctx.fillRect(0, H * 0.5, W, H);

    // Top gradient (nav safety)
    const tgrad = ctx.createLinearGradient(0, 0, 0, 100);
    tgrad.addColorStop(0, "rgba(0,0,0,0.5)");
    tgrad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = tgrad;
    ctx.fillRect(0, 0, W, 100);
  }, []);

  // ── Scroll handler ────────────────────────────────────────────────────────
  useEffect(() => {
    let lastIdx = -1;

    const onScroll = () => {
      const el = wrapRef.current; if (!el) return;
      const rect  = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const p     = total > 0 ? Math.min(Math.max(-rect.top / total, 0), 1) : 0;

      const rawFrame = p * (FRAME_COUNT - 1);
      const idx      = Math.min(Math.round(rawFrame), FRAME_COUNT - 1);

      // Determine active scene
      const si = SCENES.findIndex((s) => idx >= s.range[0] && idx <= s.range[1]);
      const sceneIdx = si >= 0 ? si : SCENES.length - 1;

      // Local progress within scene (0..1)
      const sceneRange = SCENES[sceneIdx].range;
      const localP = (idx - sceneRange[0]) / (sceneRange[1] - sceneRange[0]);
      const textOut = localP > 0.85;

      setGlobProg(p);
      setActiveScene(sceneIdx);
      setTextVisible(!textOut);
      setFrameIndex(idx);

      if (idx !== lastIdx) {
        lastIdx = idx;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(idx));
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [drawFrame]);

  const scene = SCENES[activeScene];

  return (
    <div ref={wrapRef} style={{ position: "relative", height: "550vh" }}>
      {/* Sticky viewport */}
      <div style={{
        position: "sticky", top: 0,
        height: "100vh", overflow: "hidden",
        background: "#0a0908",
      }}>
        {/* CANVAS — real frame sequence */}
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            opacity: loadPct > 5 ? 1 : 0,
            transition: "opacity 1s ease",
          }}
        />

        {/* Loading bar overlay */}
        {!fullyLoaded && (
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            height: 2, background: "rgba(201,169,110,0.15)", zIndex: 20,
          }}>
            <div style={{
              height: "100%", width: `${loadPct}%`,
              background: "var(--gold)", transition: "width 0.3s ease",
            }} />
          </div>
        )}

        {/* ── TEXT OVERLAY — changes per scene ── */}
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column",
          justifyContent: "center",
          padding: scene.align === "center"
            ? "80px 10vw 0"
            : scene.align === "left"
              ? "80px 10vw 0 8vw"
              : "80px 8vw 0 10vw",
          alignItems: scene.align === "center"
            ? "center"
            : scene.align === "left"
              ? "flex-start"
              : "flex-end",
          textAlign: scene.align,
          zIndex: 5, pointerEvents: "none",
        }}>
          <div style={{
            opacity: textVisible ? 1 : 0,
            transform: textVisible ? "translateY(0)" : "translateY(-18px)",
            transition: "opacity 0.55s ease, transform 0.55s ease",
            maxWidth: 840,
          }}>
            {/* Scene kicker */}
            <div style={{
              fontFamily: "var(--sans)", fontWeight: 400,
              fontSize: "0.6rem", letterSpacing: "0.45em",
              textTransform: "uppercase", color: "var(--gold)",
              marginBottom: 20,
            }}>
              {scene.kicker}
            </div>

            {/* Main headline — HUGE Cormorant */}
            <h1 style={{
              fontFamily: "var(--serif)", fontWeight: 300,
              fontSize: "clamp(3.5rem,10vw,10rem)",
              lineHeight: 0.92, letterSpacing: "-0.025em",
              color: "#ffffff",
              whiteSpace: "pre-line",
              marginBottom: 28,
              textShadow: "0 4px 48px rgba(0,0,0,0.4)",
            }}>
              {scene.headline}
            </h1>

            {/* Sub */}
            <p style={{
              fontFamily: "var(--sans)", fontWeight: 300,
              fontSize: "clamp(0.9rem,1.6vw,1.125rem)",
              lineHeight: 1.8,
              color: "rgba(255,255,255,0.65)",
              maxWidth: 460,
              marginLeft: scene.align === "right" ? "auto" : undefined,
              marginRight: scene.align === "left" ? "auto" : undefined,
            }}>
              {scene.sub}
            </p>

            {/* CTA button */}
            <div style={{ marginTop: 36, pointerEvents: "auto" }}>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 10,
                  fontFamily: "var(--sans)", fontWeight: 400,
                  fontSize: "0.8rem", letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  background: "var(--gold)",
                  color: "var(--ink)",
                  padding: "14px 32px", borderRadius: 40,
                  boxShadow: "0 8px 32px rgba(201,169,110,0.3)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 48px rgba(201,169,110,0.45)";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(201,169,110,0.3)";
                }}
              >
                {scene.cta}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* ── RIGHT SIDE — scene indicator ── */}
        <div style={{
          position: "absolute", right: 36, top: "50%",
          transform: "translateY(-50%)",
          display: "flex", flexDirection: "column",
          gap: 12, zIndex: 10, pointerEvents: "none",
        }}>
          {SCENES.map((_, i) => (
            <div key={i} style={{
              width: i === activeScene ? 2 : 1,
              height: i === activeScene ? 36 : 12,
              background: i === activeScene
                ? "var(--gold)"
                : "rgba(255,255,255,0.2)",
              borderRadius: 2,
              transition: "all 0.5s cubic-bezier(0.16,1,0.3,1)",
            }} />
          ))}
        </div>

        {/* ── BOTTOM — frame progress bar ── */}
        <div style={{
          position: "absolute", bottom: 0,
          left: 0, right: 0, height: 1,
          background: "rgba(255,255,255,0.06)",
          zIndex: 10,
        }}>
          <div style={{
            height: "100%",
            width: `${globProg * 100}%`,
            background: "var(--gold)",
            transition: "width 0.05s linear",
          }} />
        </div>

        {/* ── BOTTOM LEFT — scene number ── */}
        <div style={{
          position: "absolute", bottom: 32, left: 40,
          fontFamily: "var(--sans)", fontSize: "0.65rem",
          letterSpacing: "0.3em", color: "rgba(255,255,255,0.3)",
          zIndex: 10,
        }}>
          {String(activeScene + 1).padStart(2,"0")} / {String(SCENES.length).padStart(2,"0")}
        </div>

        {/* ── SCROLL PROMPT ── */}
        <div style={{
          position: "absolute", bottom: 40, right: 40,
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          opacity: globProg < 0.025 ? 1 : 0,
          transition: "opacity 0.5s ease",
          zIndex: 10, pointerEvents: "none",
        }}>
          <span style={{
            fontFamily: "var(--sans)", fontSize: "0.55rem",
            letterSpacing: "0.4em", textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
            writingMode: "vertical-rl",
          }}>Scroll</span>
          <div style={{
            width: 1, height: 48,
            background: "linear-gradient(to bottom, var(--gold), transparent)",
          }} />
        </div>

        {/* ── FRAME COUNTER (debug-style micro label) ── */}
        <div style={{
          position: "absolute", top: 80, right: 40,
          fontFamily: "var(--sans)", fontSize: "0.55rem",
          letterSpacing: "0.2em", color: "rgba(255,255,255,0.15)",
          zIndex: 10,
        }}>
          {String(frameIndex + 1).padStart(3,"0")} / {FRAME_COUNT}
        </div>
      </div>
    </div>
  );
}
