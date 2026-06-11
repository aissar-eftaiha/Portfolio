"use client";
import { personalInfo } from "../lib/data";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
        padding: "32px 24px",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--accent)",
              fontWeight: 700,
              fontSize: 16,
            }}
          >
            AE
          </span>
          <span style={{ color: "var(--muted)", fontSize: 13 }}>
            · {personalInfo.name} · Built with Next.js 15
          </span>
        </div>
        <p style={{ color: "var(--muted)", fontSize: 12, fontFamily: "var(--font-mono)" }}>
          © {new Date().getFullYear()} · Amman, Jordan
        </p>
      </div>
    </footer>
  );
}
