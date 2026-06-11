"use client";
import { useState } from "react";
import { personalInfo } from "../lib/data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handle = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e: React.MouseEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    padding: "14px 16px",
    color: "var(--text)",
    fontSize: 15,
    outline: "none",
    fontFamily: "var(--font-sans)",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" style={{ background: "var(--bg2)" }}>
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
            // contact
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
          Let&apos;s Work Together
        </h2>
        <p style={{ color: "var(--muted)", fontSize: 17, marginBottom: 64, maxWidth: 480 }}>
          Open to new opportunities, freelance projects, or just a good tech conversation.
          Reach out — I respond quickly.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left: form */}
          <div>
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: "block",
                  color: "var(--muted)",
                  fontSize: 13,
                  fontWeight: 500,
                  marginBottom: 8,
                  fontFamily: "var(--font-mono)",
                }}
              >
                name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handle}
                placeholder="Your name"
                style={inputStyle}
                onFocus={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "var(--accent)")
                }
                onBlur={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "var(--border)")
                }
              />
            </div>
            <div style={{ marginBottom: 20 }}>
              <label
                style={{
                  display: "block",
                  color: "var(--muted)",
                  fontSize: 13,
                  fontWeight: 500,
                  marginBottom: 8,
                  fontFamily: "var(--font-mono)",
                }}
              >
                email
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handle}
                placeholder="your@email.com"
                style={inputStyle}
                onFocus={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "var(--accent)")
                }
                onBlur={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "var(--border)")
                }
              />
            </div>
            <div style={{ marginBottom: 28 }}>
              <label
                style={{
                  display: "block",
                  color: "var(--muted)",
                  fontSize: 13,
                  fontWeight: 500,
                  marginBottom: 8,
                  fontFamily: "var(--font-mono)",
                }}
              >
                message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handle}
                placeholder="Tell me about your project..."
                rows={5}
                style={{ ...inputStyle, resize: "vertical" }}
                onFocus={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "var(--accent)")
                }
                onBlur={(e) =>
                  ((e.target as HTMLElement).style.borderColor = "var(--border)")
                }
              />
            </div>
            <button
              onClick={submit}
              disabled={!form.name || !form.email || !form.message}
              style={{
                width: "100%",
                background: sent ? "var(--green)" : "var(--accent)",
                color: "#fff",
                padding: "15px 32px",
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 700,
                border: "none",
                cursor: form.name && form.email && form.message ? "pointer" : "not-allowed",
                opacity: form.name && form.email && form.message ? 1 : 0.5,
                transition: "background 0.3s, transform 0.2s",
                boxShadow: "0 4px 20px rgba(99,102,241,0.3)",
              }}
            >
              {sent ? "✓ Opening your mail client..." : "Send Message →"}
            </button>
          </div>

          {/* Right: info */}
          <div>
            <div
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: 32,
                marginBottom: 24,
              }}
            >
              <h3 style={{ color: "var(--text)", fontSize: 17, fontWeight: 700, marginBottom: 24 }}>
                Direct Contact
              </h3>
              {[
                {
                  icon: "✉️",
                  label: "Email",
                  val: personalInfo.email,
                  href: `mailto:${personalInfo.email}`,
                },
                {
                  icon: "📱",
                  label: "Phone",
                  val: personalInfo.phone,
                  href: `tel:${personalInfo.phone}`,
                },
                {
                  icon: "📍",
                  label: "Location",
                  val: personalInfo.location,
                  href: null,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    gap: 14,
                    alignItems: "center",
                    padding: "14px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <span style={{ fontSize: 20, width: 28, textAlign: "center" }}>{item.icon}</span>
                  <div>
                    <p style={{ color: "var(--muted)", fontSize: 12, marginBottom: 2, fontFamily: "var(--font-mono)" }}>
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        style={{
                          color: "var(--accent2)",
                          fontSize: 14,
                          fontWeight: 500,
                          textDecoration: "none",
                          transition: "color 0.2s",
                        }}
                        onMouseEnter={(e) =>
                          ((e.target as HTMLElement).style.color = "var(--text)")
                        }
                        onMouseLeave={(e) =>
                          ((e.target as HTMLElement).style.color = "var(--accent2)")
                        }
                      >
                        {item.val}
                      </a>
                    ) : (
                      <p style={{ color: "var(--text)", fontSize: 14, fontWeight: 500 }}>
                        {item.val}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: 28,
              }}
            >
              <h3 style={{ color: "var(--text)", fontSize: 16, fontWeight: 700, marginBottom: 20 }}>
                Find me on
              </h3>
              <div style={{ display: "flex", gap: 12 }}>
                {[
                  {
                    name: "GitHub",
                    href: personalInfo.github,
                    icon: (
                      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                    ),
                  },
                  {
                    name: "LinkedIn",
                    href: personalInfo.linkedin,
                    icon: (
                      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    ),
                  },
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      flex: 1,
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      borderRadius: 10,
                      padding: "12px 16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      color: "var(--muted)",
                      fontSize: 14,
                      fontWeight: 600,
                      textDecoration: "none",
                      transition: "border-color 0.2s, color 0.2s",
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
                    {s.icon}
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
