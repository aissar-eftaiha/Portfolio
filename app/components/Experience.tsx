"use client";
import { experience, education, certifications } from "../lib/data";

export default function Experience() {
  return (
    <section id="experience" style={{ background: "var(--bg2)" }}>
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
            // experience
          </span>
        </div>
        <h2
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 800,
            letterSpacing: "-1px",
            marginBottom: 64,
            color: "var(--text)",
          }}
        >
          Career Journey
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
          }}
          className="exp-grid"
        >
          {/* Work experience timeline */}
          <div>
            <h3
              style={{
                color: "var(--text)",
                fontSize: 18,
                fontWeight: 700,
                marginBottom: 32,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <svg width="18" height="18" fill="none" stroke="var(--accent)" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
              </svg>
              Work Experience
            </h3>

            <div style={{ position: "relative" }}>
              {/* Timeline line */}
              <div
                style={{
                  position: "absolute",
                  left: 10,
                  top: 0,
                  bottom: 0,
                  width: 2,
                  background:
                    "linear-gradient(to bottom, var(--accent), transparent)",
                  opacity: 0.3,
                }}
              />

              {experience.map((job, i) => (
                <div
                  key={i}
                  style={{
                    position: "relative",
                    paddingLeft: 36,
                    marginBottom: 40,
                  }}
                >
                  {/* Dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: 4,
                      top: 6,
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      background: job.current ? "var(--accent)" : "var(--surface)",
                      border: "2px solid",
                      borderColor: job.current ? "var(--accent)" : "var(--border)",
                      boxShadow: job.current ? "0 0 12px rgba(99,102,241,0.5)" : "none",
                    }}
                  />

                  <div
                    style={{
                      background: "var(--card)",
                      border: "1px solid",
                      borderColor: job.current ? "rgba(99,102,241,0.3)" : "var(--border)",
                      borderRadius: 12,
                      padding: 24,
                      transition: "border-color 0.2s",
                    }}
                    className="card-hover"
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 12,
                        flexWrap: "wrap",
                        marginBottom: 8,
                      }}
                    >
                      <div>
                        <h4
                          style={{
                            color: "var(--text)",
                            fontSize: 17,
                            fontWeight: 700,
                            marginBottom: 2,
                          }}
                        >
                          {job.role}
                        </h4>
                        <p
                          style={{
                            color: "var(--accent2)",
                            fontSize: 14,
                            fontWeight: 600,
                          }}
                        >
                          {job.company}
                        </p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        {job.current && (
                          <span
                            style={{
                              background: "rgba(52,211,153,0.1)",
                              border: "1px solid rgba(52,211,153,0.3)",
                              color: "var(--green)",
                              fontSize: 11,
                              fontWeight: 600,
                              padding: "3px 10px",
                              borderRadius: 999,
                              display: "inline-block",
                              marginBottom: 4,
                            }}
                          >
                            Current
                          </span>
                        )}
                        <p
                          style={{
                            color: "var(--muted)",
                            fontSize: 12,
                            fontFamily: "var(--font-mono)",
                          }}
                        >
                          {job.period}
                        </p>
                      </div>
                    </div>

                    <p
                      style={{
                        color: "var(--muted)",
                        fontSize: 14,
                        lineHeight: 1.7,
                        marginBottom: 16,
                      }}
                    >
                      {job.description}
                    </p>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {job.tech.map((t) => (
                        <span
                          key={t}
                          style={{
                            background: "rgba(99,102,241,0.08)",
                            border: "1px solid rgba(99,102,241,0.2)",
                            color: "var(--accent2)",
                            padding: "3px 10px",
                            borderRadius: 6,
                            fontSize: 12,
                            fontFamily: "var(--font-mono)",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & certs */}
          <div>
            <h3
              style={{
                color: "var(--text)",
                fontSize: 18,
                fontWeight: 700,
                marginBottom: 32,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <svg width="18" height="18" fill="none" stroke="var(--accent)" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              Education
            </h3>

            {education.map((edu, i) => (
              <div
                key={i}
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: 24,
                  marginBottom: 24,
                }}
                className="card-hover"
              >
                <h4
                  style={{
                    color: "var(--text)",
                    fontSize: 16,
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  {edu.degree}
                </h4>
                <p style={{ color: "var(--accent2)", fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
                  {edu.institution}
                </p>
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: 13,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {edu.period} · {edu.location}
                </p>
              </div>
            ))}

            <h3
              style={{
                color: "var(--text)",
                fontSize: 18,
                fontWeight: 700,
                margin: "40px 0 24px",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <svg width="18" height="18" fill="none" stroke="var(--accent)" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="7" />
                <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
              </svg>
              Certifications
            </h3>

            {certifications.map((cert, i) => (
              <div
                key={i}
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 12,
                  padding: 24,
                  position: "relative",
                  overflow: "hidden",
                }}
                className="card-hover"
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: "linear-gradient(90deg, var(--accent), var(--accent2))",
                  }}
                />
                <h4
                  style={{
                    color: "var(--text)",
                    fontSize: 16,
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  {cert.name}
                </h4>
                <p style={{ color: "var(--accent2)", fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
                  {cert.issuer}
                </p>
                <div style={{ display: "flex", gap: 12 }}>
                  <span style={{ color: "var(--muted)", fontSize: 13, fontFamily: "var(--font-mono)" }}>
                    {cert.year}
                  </span>
                  <span style={{ color: "var(--muted)", fontSize: 13 }}>·</span>
                  <span style={{ color: "var(--muted)", fontSize: 13, fontFamily: "var(--font-mono)" }}>
                    {cert.hours}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .exp-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
