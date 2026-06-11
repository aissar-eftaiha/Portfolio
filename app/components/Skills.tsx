"use client";
import { useState, ReactElement } from "react";
import { skills } from "../lib/data";

const icons: Record<string, ReactElement> = {
  Server: (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  ),
  Monitor: (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  Database: (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  ),
  Wrench: (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
    </svg>
  ),
};

export default function Skills() {
  const [active, setActive] = useState(0);

  return (
    <section id="skills">
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ marginBottom: 16 }}>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--accent)",
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            // skills
          </span>
        </div>
        <h2
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 800,
            letterSpacing: "-1px",
            marginBottom: 52,
            color: "var(--text)",
          }}
        >
          Technical Stack
        </h2>

        {/* Category tabs */}
        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 40,
            flexWrap: "wrap",
          }}
        >
          {skills.map((s, i) => (
            <button
              key={s.category}
              onClick={() => setActive(i)}
              style={{
                padding: "10px 22px",
                borderRadius: 8,
                border: "1px solid",
                borderColor: active === i ? "var(--accent)" : "var(--border)",
                background: active === i ? "rgba(99,102,241,0.12)" : "transparent",
                color: active === i ? "var(--accent2)" : "var(--muted)",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span style={{ color: active === i ? "var(--accent)" : "var(--muted)" }}>
                {icons[s.icon]}
              </span>
              {s.category}
            </button>
          ))}
        </div>

        {/* Skills display */}
        <div
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 16,
            padding: "40px 40px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 28,
            }}
          >
            {skills[active].items.map((skill) => (
              <div key={skill.name}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 8,
                  }}
                >
                  <span style={{ color: "var(--text)", fontSize: 15, fontWeight: 500 }}>
                    {skill.name}
                  </span>
                  <span
                    style={{
                      color: "var(--accent2)",
                      fontSize: 13,
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {skill.level}%
                  </span>
                </div>
                <div
                  style={{
                    height: 6,
                    background: "var(--surface)",
                    borderRadius: 999,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${skill.level}%`,
                      background:
                        "linear-gradient(90deg, var(--accent), var(--accent2))",
                      borderRadius: 999,
                      boxShadow: "0 0 10px rgba(99,102,241,0.4)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All tech pills */}
        <div style={{ marginTop: 48 }}>
          <p
            style={{
              color: "var(--muted)",
              fontSize: 13,
              marginBottom: 16,
              fontFamily: "var(--font-mono)",
            }}
          >
            // all technologies
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {[
              "C#", ".NET Core", "ASP.NET", "React", "TypeScript",
              "Node.js", "Express.js", "MongoDB", "PostgreSQL",
              "Redux Toolkit", "Entity Framework", "REST API",
              "Git", "Vercel", "Railway", "Render", "MongoDB Atlas",
              "Tailwind CSS", "Postman",
            ].map((tech) => (
              <span
                key={tech}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  color: "var(--muted)",
                  padding: "5px 14px",
                  borderRadius: 999,
                  fontSize: 13,
                  fontFamily: "var(--font-mono)",
                  transition: "border-color 0.2s, color 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                  (e.currentTarget as HTMLElement).style.color = "var(--accent2)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLElement).style.color = "var(--muted)";
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
