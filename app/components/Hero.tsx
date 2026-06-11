"use client";
import { useEffect, useState } from "react";
import { personalInfo } from "../lib/data";

const roles = [
  "Full Stack Developer",
  ".NET Core Engineer",
  "MERN Stack Builder",
  "API Designer",
];

const codeLines = [
  '> aysar.role = "Full Stack Developer"',
  '> aysar.stack = [".NET", "React", "Node"]',
  '> aysar.status = "open to opportunities"',
  '> aysar.location = "Amman, Jordan 🇯🇴"',
  '> aysar.build() // ✓ Ready to ship',
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [charIdx, setCharIdx] = useState(0);
  const [codeVisible, setCodeVisible] = useState<number[]>([]);

  // Typing role
  useEffect(() => {
    const current = roles[roleIdx];
    if (charIdx < current.length) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIdx + 1));
        setCharIdx(charIdx + 1);
      }, 70);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setDisplayed("");
        setCharIdx(0);
        setRoleIdx((i) => (i + 1) % roles.length);
      }, 2200);
      return () => clearTimeout(t);
    }
  }, [charIdx, roleIdx]);

  // Code lines appear one by one
  useEffect(() => {
    codeLines.forEach((_, i) => {
      setTimeout(
        () => setCodeVisible((prev) => [...prev, i]),
        600 + i * 400
      );
    });
  }, []);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 80,
      }}
      className="grid-bg"
    >
      {/* Glow blobs */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          left: "0%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(129,140,248,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "0 24px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60,
          alignItems: "center",
          width: "100%",
        }}
        className="hero-grid"
      >
        {/* Left: Text */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.25)",
              borderRadius: 999,
              padding: "6px 16px",
              marginBottom: 28,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "var(--green)",
                display: "inline-block",
                boxShadow: "0 0 8px var(--green)",
              }}
            />
            <span
              style={{
                color: "var(--accent2)",
                fontSize: 13,
                fontWeight: 500,
                fontFamily: "var(--font-mono)",
              }}
            >
              Available for work
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(36px, 5vw, 58px)",
              fontWeight: 800,
              lineHeight: 1.08,
              marginBottom: 12,
              letterSpacing: "-1.5px",
              color: "var(--text)",
            }}
          >
            {personalInfo.name}
          </h1>

          <div
            style={{
              fontSize: "clamp(18px, 2.5vw, 26px)",
              fontWeight: 600,
              marginBottom: 24,
              minHeight: 36,
              color: "var(--accent2)",
              fontFamily: "var(--font-mono)",
            }}
          >
            {displayed}
            <span className="cursor" style={{ color: "var(--accent)" }}>
              |
            </span>
          </div>

          <p
            style={{
              color: "var(--muted)",
              fontSize: 17,
              lineHeight: 1.7,
              maxWidth: 480,
              marginBottom: 40,
            }}
          >
            {personalInfo.summary}
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a
              href="#projects"
              style={{
                background: "var(--accent)",
                color: "#fff",
                padding: "14px 32px",
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 700,
                textDecoration: "none",
                transition: "transform 0.2s, box-shadow 0.2s",
                boxShadow: "0 4px 20px rgba(99,102,241,0.3)",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.transform = "translateY(-2px)";
                (e.target as HTMLElement).style.boxShadow =
                  "0 8px 30px rgba(99,102,241,0.4)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.transform = "translateY(0)";
                (e.target as HTMLElement).style.boxShadow =
                  "0 4px 20px rgba(99,102,241,0.3)";
              }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              style={{
                background: "transparent",
                color: "var(--text)",
                padding: "14px 32px",
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 600,
                textDecoration: "none",
                border: "1px solid var(--border)",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.borderColor = "var(--accent)";
                (e.target as HTMLElement).style.color = "var(--accent2)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.borderColor = "var(--border)";
                (e.target as HTMLElement).style.color = "var(--text)";
              }}
            >
              Get in Touch
            </a>
          </div>

          {/* Social links */}
          <div
            style={{ display: "flex", gap: 16, marginTop: 36, alignItems: "center" }}
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--muted)",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--text)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "var(--muted)")
              }
            >
              <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--muted)",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--text)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "var(--muted)")
              }
            >
              <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              style={{
                color: "var(--muted)",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--text)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "var(--muted)")
              }
            >
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right: Terminal */}
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 24px 60px rgba(0,0,0,0.4), 0 0 40px rgba(99,102,241,0.08)",
          }}
          className="terminal-card"
        >
          {/* Terminal header */}
          <div
            style={{
              background: "var(--surface)",
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: 8,
              borderBottom: "1px solid var(--border)",
            }}
          >
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f56", display: "inline-block" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e", display: "inline-block" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#27c840", display: "inline-block" }} />
            <span
              style={{
                marginLeft: 8,
                color: "var(--muted)",
                fontSize: 13,
                fontFamily: "var(--font-mono)",
              }}
            >
              aysar@portfolio ~ %
            </span>
          </div>

          {/* Terminal body */}
          <div style={{ padding: "20px 20px 24px", fontFamily: "var(--font-mono)", fontSize: 14 }}>
            {codeLines.map((line, i) => (
              <div
                key={i}
                style={{
                  opacity: codeVisible.includes(i) ? 1 : 0,
                  transform: codeVisible.includes(i) ? "none" : "translateX(-8px)",
                  transition: "opacity 0.4s ease, transform 0.4s ease",
                  marginBottom: 10,
                  lineHeight: 1.6,
                  color:
                    line.startsWith(">")
                      ? line.includes("✓")
                        ? "var(--green)"
                        : "var(--accent2)"
                      : "var(--muted)",
                }}
              >
                {line}
              </div>
            ))}
            {codeVisible.length >= codeLines.length && (
              <div
                style={{
                  marginTop: 16,
                  padding: "12px 16px",
                  background: "rgba(52,211,153,0.08)",
                  borderRadius: 8,
                  border: "1px solid rgba(52,211,153,0.2)",
                  color: "var(--green)",
                  fontSize: 13,
                }}
              >
                ✓ Build successful — ready to ship great software
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .terminal-card { display: none; }
        }
      `}</style>
    </section>
  );
}
