"use client";
import { useState, ReactElement } from "react";
import { projects } from "../lib/data";

const projectIcons: Record<string, ReactElement> = {
  GraduationCap: (
    <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  ),
  CheckSquare: (
    <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
    </svg>
  ),
  Droplets: (
    <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
      <path d="M12.56 6.6A10.97 10.97 0 0014 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 01-11.91 4.97" />
    </svg>
  ),
};

const featured = projects.filter((p) => p.featured);

export default function Projects() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="projects">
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
            // projects
          </span>
        </div>
        <h2
          style={{
            fontSize: "clamp(28px, 4vw, 44px)",
            fontWeight: 800,
            letterSpacing: "-1px",
            marginBottom: 16,
            color: "var(--text)",
          }}
        >
          Featured Work
        </h2>
        <p style={{ color: "var(--muted)", fontSize: 16, marginBottom: 56, maxWidth: 520 }}>
          Production-grade projects built with real-world constraints — API reliability,
          scalable architecture, and clean code.
        </p>

        {/* Featured grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 24,
            marginBottom: 40,
          }}
        >
          {featured.map((project) => {
            const isOpen = expanded === project.name;
            return (
              <div
                key={project.name}
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: 16,
                  overflow: "hidden",
                  transition: "transform 0.3s, box-shadow 0.3s, border-color 0.3s",
                  cursor: "pointer",
                }}
                className="card-hover"
                onClick={() => setExpanded(isOpen ? null : project.name)}
              >
                {/* Color accent bar */}
                <div
                  style={{
                    height: 4,
                    background: `linear-gradient(90deg, ${project.color}, transparent)`,
                  }}
                />

                <div style={{ padding: 28 }}>
                  {/* Icon + name */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        background: `${project.color}18`,
                        border: `1px solid ${project.color}30`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: project.color,
                        flexShrink: 0,
                      }}
                    >
                      {projectIcons[project.icon]}
                    </div>
                    <div>
                      <h3
                        style={{
                          color: "var(--text)",
                          fontSize: 18,
                          fontWeight: 700,
                          marginBottom: 2,
                        }}
                      >
                        {project.name}
                      </h3>
                      <p style={{ color: "var(--muted)", fontSize: 13 }}>
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <p
                    style={{
                      color: "var(--muted)",
                      fontSize: 14,
                      lineHeight: 1.7,
                      marginBottom: 20,
                    }}
                  >
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          background: `${project.color}10`,
                          border: `1px solid ${project.color}25`,
                          color: project.color,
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

                  {/* Expand */}
                  {isOpen && (
                    <div
                      style={{
                        borderTop: "1px solid var(--border)",
                        paddingTop: 20,
                        marginTop: 4,
                      }}
                    >
                      <div style={{ marginBottom: 16 }}>
                        <p
                          style={{
                            color: "var(--muted)",
                            fontSize: 12,
                            fontFamily: "var(--font-mono)",
                            marginBottom: 4,
                          }}
                        >
                          Problem
                        </p>
                        <p style={{ color: "var(--text)", fontSize: 14, lineHeight: 1.6 }}>
                          {project.problem}
                        </p>
                      </div>
                      <div style={{ marginBottom: 16 }}>
                        <p
                          style={{
                            color: "var(--muted)",
                            fontSize: 12,
                            fontFamily: "var(--font-mono)",
                            marginBottom: 4,
                          }}
                        >
                          Solution
                        </p>
                        <p style={{ color: "var(--text)", fontSize: 14, lineHeight: 1.6 }}>
                          {project.solution}
                        </p>
                      </div>
                      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {project.highlights.map((h) => (
                          <li
                            key={h}
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: 8,
                              color: "var(--muted)",
                              fontSize: 13,
                              marginBottom: 6,
                              lineHeight: 1.5,
                            }}
                          >
                            <span
                              style={{
                                width: 16,
                                height: 16,
                                borderRadius: "50%",
                                background: `${project.color}20`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                                marginTop: 1,
                              }}
                            >
                              <svg width="8" height="8" fill={project.color} viewBox="0 0 8 8">
                                <circle cx="4" cy="4" r="4" />
                              </svg>
                            </span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div
                    style={{
                      display: "flex",
                      gap: 12,
                      marginTop: 20,
                      paddingTop: 16,
                      borderTop: "1px solid var(--border)",
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        flex: 1,
                        background: "var(--surface)",
                        border: "1px solid var(--border)",
                        color: "var(--text)",
                        padding: "9px 16px",
                        borderRadius: 8,
                        fontSize: 13,
                        fontWeight: 600,
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                        transition: "border-color 0.2s",
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent)")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")
                      }
                    >
                      <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                      GitHub
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          flex: 1,
                          background: `${project.color}15`,
                          border: `1px solid ${project.color}40`,
                          color: project.color,
                          padding: "9px 16px",
                          borderRadius: 8,
                          fontSize: 13,
                          fontWeight: 600,
                          textDecoration: "none",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          transition: "background 0.2s",
                        }}
                        onMouseEnter={(e) =>
                          ((e.currentTarget as HTMLElement).style.background = `${project.color}25`)
                        }
                        onMouseLeave={(e) =>
                          ((e.currentTarget as HTMLElement).style.background = `${project.color}15`)
                        }
                      >
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                        Live Demo
                      </a>
                    )}
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpanded(isOpen ? null : project.name);
                    }}
                    style={{
                      width: "100%",
                      marginTop: 10,
                      background: "none",
                      border: "none",
                      color: "var(--muted)",
                      fontSize: 12,
                      cursor: "pointer",
                      fontFamily: "var(--font-mono)",
                      padding: "4px 0",
                    }}
                  >
                    {isOpen ? "▲ less" : "▼ see details"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}