import React from "react";

export default function About({ data, theme }) {
  const skills = [
    { name: "Kubernetes", level: 95, icon: "⚙️" },
    { name: "AWS/GCP", level: 90, icon: "☁️" },
    { name: "Terraform", level: 92, icon: "🏗️" },
    { name: "Docker", level: 95, icon: "🐳" },
    { name: "CI/CD", level: 93, icon: "🔄" },
    { name: "Monitoring", level: 88, icon: "📊" }
  ];

  return (
    <section
      id="about"
      style={{
        padding: "5rem 0",
        background: theme.secondary
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 2rem"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: "700",
              color: theme.text,
              marginBottom: "1rem"
            }}
          >
            About Me
          </h2>
          <div
            style={{
              width: "60px",
              height: "4px",
              background: theme.accent,
              margin: "0 auto",
              borderRadius: "2px"
            }}
          />
        </div>

        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "center"
          }}
        >
          {/* Left Side - About Text */}
          <div style={{ position: "relative" }}>
            <h3
              style={{
                fontSize: "1.8rem",
                fontWeight: "600",
                color: theme.text,
                marginBottom: "1.5rem"
              }}
            >
              DevOps Engineer & Cloud Enthusiast
            </h3>
            
            <p
              style={{
                fontSize: "1.1rem",
                lineHeight: "1.7",
                color: theme.text,
                opacity: 0.8,
                marginBottom: "2rem"
              }}
            >
              {data.summary}
            </p>

            <div className="contact-info-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <h4 style={{ color: theme.accent, marginBottom: "0.5rem" }}>📧 Email</h4>
                <p style={{ color: theme.text }}>{data.email}</p>
              </div>
              <div>
                <h4 style={{ color: theme.accent, marginBottom: "0.5rem" }}>📱 Phone</h4>
                <p style={{ color: theme.text }}>{data.phone}</p>
              </div>
              <div>
                <h4 style={{ color: theme.accent, marginBottom: "0.5rem" }}>💼 LinkedIn</h4>
                <p style={{ color: theme.text }}>{data.linkedin}</p>
              </div>
              <div>
                <h4 style={{ color: theme.accent, marginBottom: "0.5rem" }}>📍 Location</h4>
                <p style={{ color: theme.text }}>{data.location}</p>
              </div>
            </div>
          </div>

          {/* Right Side - Skills */}
          <div>
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: "600",
                color: theme.text,
                marginBottom: "2rem"
              }}
            >
              Core Skills
            </h3>
            
            {skills.map((skill, index) => (
              <div key={index} style={{ marginBottom: "1.5rem" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "0.5rem"
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ fontSize: "1.2rem" }}>{skill.icon}</span>
                    <span style={{ fontWeight: "500", color: theme.text }}>{skill.name}</span>
                  </span>
                  <span style={{ color: theme.accent, fontWeight: "600" }}>{skill.level}%</span>
                </div>
                
                <div
                  style={{
                    width: "100%",
                    height: "8px",
                    background: theme.border,
                    borderRadius: "4px",
                    overflow: "hidden"
                  }}
                >
                  <div
                    style={{
                      width: `${skill.level}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent}80)`,
                      borderRadius: "4px",
                      transition: "width 1s ease"
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
