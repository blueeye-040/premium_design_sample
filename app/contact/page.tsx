"use client";
import { useState } from "react";
import { PageHero, Reveal, Footer } from "../components/UI";

const INPUT_STYLE: React.CSSProperties = {
  width: "100%",
  padding: "16px 20px",
  borderRadius: 10,
  border: "1px solid rgba(201,169,110,0.15)",
  background: "rgba(255,255,255,0.03)",
  color: "var(--platinum)",
  fontSize: "0.9375rem",
  fontFamily: "var(--sans)",
  fontWeight: 300,
  marginBottom: 18,
  outline: "none",
  transition: "border-color 0.3s ease",
};

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", layout: "", message: ""
  });
  const [sent, setSent] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <div style={{ background: "var(--ink)", minHeight: "100vh" }}>
      <PageHero
        kicker="Book a Consultation"
        title="Let&apos;s design your<br/>dream kitchen."
        sub="Free design consultation. We visit your home, take measurements and show you 3D renders within 72 hours. No obligation."
      />

      <section style={{ background: "var(--ink)", padding: "0 0 140px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 80 }}>

            {/* Form */}
            <Reveal>
              {sent ? (
                <div style={{
                  padding: "60px 48px",
                  border: "1px solid rgba(201,169,110,0.2)",
                  borderRadius: 20,
                  textAlign: "center",
                  background: "rgba(201,169,110,0.04)",
                }}>
                  <div style={{
                    fontFamily: "var(--serif)", fontWeight: 300,
                    fontSize: "3rem", color: "var(--gold)", marginBottom: 16,
                  }}>✦</div>
                  <h2 style={{
                    fontFamily: "var(--serif)", fontWeight: 300,
                    fontSize: "2rem", color: "var(--platinum)", marginBottom: 16,
                  }}>
                    Thank you, {form.name.split(" ")[0]}.
                  </h2>
                  <p style={{
                    fontFamily: "var(--sans)", fontWeight: 300,
                    fontSize: "1rem", lineHeight: 1.7,
                    color: "rgba(245,243,240,0.5)",
                  }}>
                    Our design team will reach out within 24 hours to schedule your free home visit and consultation.
                  </p>
                </div>
              ) : (
                <div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
                    <input
                      style={INPUT_STYLE}
                      placeholder="Full Name *"
                      value={form.name}
                      onChange={set("name")}
                      onFocus={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.5)"}
                      onBlur={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.15)"}
                    />
                    <input
                      style={INPUT_STYLE}
                      placeholder="Email Address *"
                      value={form.email}
                      onChange={set("email")}
                      onFocus={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.5)"}
                      onBlur={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.15)"}
                    />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
                    <input
                      style={INPUT_STYLE}
                      placeholder="Phone / WhatsApp"
                      value={form.phone}
                      onChange={set("phone")}
                      onFocus={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.5)"}
                      onBlur={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.15)"}
                    />
                    <select
                      style={{ ...INPUT_STYLE, cursor: "pointer" }}
                      value={form.layout}
                      onChange={set("layout")}
                      onFocus={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.5)"}
                      onBlur={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.15)"}
                    >
                      <option value="">Kitchen Layout</option>
                      <option>Island Kitchen</option>
                      <option>L-Shaped Kitchen</option>
                      <option>U-Shaped Kitchen</option>
                      <option>Parallel Kitchen</option>
                      <option>Straight / In-Line</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <textarea
                    style={{ ...INPUT_STYLE, minHeight: 130, resize: "vertical" }}
                    placeholder="Tell us about your project — approximate size, timeline, any specific requirements..."
                    value={form.message}
                    onChange={set("message")}
                    onFocus={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.5)"}
                    onBlur={e => e.currentTarget.style.borderColor = "rgba(201,169,110,0.15)"}
                  />
                  <button
                    onClick={() => { if (form.name && form.email) setSent(true); }}
                    style={{
                      fontFamily: "var(--sans)", fontWeight: 400,
                      fontSize: "0.8125rem", letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      background: "var(--gold)", color: "var(--ink)",
                      padding: "16px 40px", borderRadius: 40,
                      width: "100%",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      boxShadow: "0 8px 32px rgba(201,169,110,0.2)",
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 16px 48px rgba(201,169,110,0.35)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "0 8px 32px rgba(201,169,110,0.2)";
                    }}
                  >
                    Request Free Consultation →
                  </button>
                </div>
              )}
            </Reveal>

            {/* Info panel */}
            <Reveal delay={0.15}>
              <div style={{ paddingTop: 8 }}>
                <div style={{
                  fontFamily: "var(--sans)", fontWeight: 400,
                  fontSize: "0.65rem", letterSpacing: "0.4em",
                  textTransform: "uppercase", color: "var(--gold)", marginBottom: 40,
                }}>Contact Details</div>

                {[
                  { label: "Email", val: "hello@betnalal.com" },
                  { label: "Phone", val: "+91 98765 43210" },
                  { label: "WhatsApp", val: "+91 98765 43210" },
                  { label: "Studio", val: "Chennai, Tamil Nadu, India" },
                  { label: "Hours", val: "Mon – Sat · 9am – 7pm" },
                ].map(({ label, val }) => (
                  <div key={label} style={{
                    padding: "18px 0",
                    borderBottom: "1px solid rgba(201,169,110,0.08)",
                  }}>
                    <div style={{
                      fontFamily: "var(--sans)", fontWeight: 400,
                      fontSize: "0.6rem", letterSpacing: "0.3em",
                      textTransform: "uppercase", color: "var(--gold)",
                      marginBottom: 6,
                    }}>{label}</div>
                    <div style={{
                      fontFamily: "var(--sans)", fontWeight: 300,
                      fontSize: "1rem", color: "rgba(245,243,240,0.6)",
                    }}>{val}</div>
                  </div>
                ))}

                {/* Promise block */}
                <div style={{
                  marginTop: 40,
                  padding: 28,
                  border: "1px solid rgba(201,169,110,0.12)",
                  borderRadius: 16,
                  background: "rgba(201,169,110,0.03)",
                }}>
                  <div style={{
                    fontFamily: "var(--serif)", fontWeight: 300,
                    fontSize: "1.4rem", color: "var(--platinum)",
                    marginBottom: 12, lineHeight: 1.3,
                  }}>Our Guarantee</div>
                  {[
                    "Free home visit & measurement",
                    "3D renders in 72 hours",
                    "Transparent fixed-price quote",
                    "6-week install timeline",
                    "10-year hardware warranty",
                  ].map((p) => (
                    <div key={p} style={{
                      display: "flex", alignItems: "center", gap: 12,
                      fontFamily: "var(--sans)", fontWeight: 300,
                      fontSize: "0.875rem", lineHeight: 2,
                      color: "rgba(245,243,240,0.5)",
                    }}>
                      <div style={{
                        width: 16, height: 1,
                        background: "var(--gold)", flexShrink: 0,
                      }} />
                      {p}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
