import React from "react";

export default function Projects({ projects, theme }) {
  const getProjectIcon = (name) => {
    if (name.toLowerCase().includes('garuda')) return '✈️';
    if (name.toLowerCase().includes('mandiri')) return '🏦';
    if (name.toLowerCase().includes('telkom')) return '📡';
    if (name.toLowerCase().includes('dls')) return '📱';
    if (name.toLowerCase().includes('media')) return '📰';
    return '🚀';
  };

  return (
    <section
      id="projects"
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
            Featured Projects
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
          className="projects-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "2rem"
          }}
        >
          {projects.map((project, index) => (
            <div
              key={index}
              style={{
                background: theme.bg,
                borderRadius: "16px",
                padding: "2rem",
                border: `1px solid ${theme.border}`,
                boxShadow: `0 10px 30px ${theme.accent}08`,
                transition: "all 0.3s ease",
                position: "relative",
                overflow: "hidden"
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = `0 20px 40px ${theme.accent}15`;
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = `0 10px 30px ${theme.accent}08`;
              }}
            >
              {/* Background decoration */}
              <div
                style={{
                  position: "absolute",
                  top: "-50%",
                  right: "-50%",
                  width: "100px",
                  height: "100px",
                  background: `${theme.accent}05`,
                  borderRadius: "50%",
                  filter: "blur(20px)"
                }}
              />

              {/* Project Icon */}
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  background: `${theme.accent}15`,
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  marginBottom: "1.5rem"
                }}
              >
                {getProjectIcon(project.name)}
              </div>

              {/* Project Details */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "1rem"
                }}
              >
                <h3
                  style={{
                    fontSize: "1.4rem",
                    fontWeight: "700",
                    color: theme.text,
                    margin: "0"
                  }}
                >
                  {project.name}
                </h3>
                
                <span
                  style={{
                    background: theme.accent,
                    color: "white",
                    padding: "0.25rem 0.75rem",
                    borderRadius: "12px",
                    fontSize: "0.8rem",
                    fontWeight: "600",
                    whiteSpace: "nowrap",
                    marginLeft: "1rem"
                  }}
                >
                  {project.period}
                </span>
              </div>

              <div
                style={{
                  color: theme.accent,
                  fontSize: "1rem",
                  fontWeight: "600",
                  marginBottom: "1rem"
                }}
              >
                {project.role}
              </div>

              <p
                style={{
                  color: theme.text,
                  opacity: 0.8,
                  lineHeight: "1.6",
                  marginBottom: "1.5rem",
                  fontSize: "0.95rem"
                }}
              >
                {project.scope}
              </p>

              {/* Project Stats or Highlights */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: "1rem",
                  borderTop: `1px solid ${theme.border}`
                }}
              >
                <div style={{ display: "flex", gap: "1rem" }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "0.7rem", color: theme.text, opacity: 0.6 }}>
                      TYPE
                    </div>
                    <div style={{ fontSize: "0.8rem", color: theme.accent, fontWeight: "600" }}>
                      Enterprise
                    </div>
                  </div>
                  
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: "0.7rem", color: theme.text, opacity: 0.6 }}>
                      SCALE
                    </div>
                    <div style={{ fontSize: "0.8rem", color: theme.accent, fontWeight: "600" }}>
                      Large
                    </div>
                  </div>
                </div>

                <button
                  style={{
                    background: "transparent",
                    border: `1px solid ${theme.accent}`,
                    color: theme.accent,
                    padding: "0.5rem 1rem",
                    borderRadius: "6px",
                    fontSize: "0.8rem",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                  onMouseOver={(e) => {
                    e.target.style.background = theme.accent;
                    e.target.style.color = "white";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.background = "transparent";
                    e.target.style.color = theme.accent;
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
