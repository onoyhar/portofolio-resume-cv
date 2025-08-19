import React, { useState } from "react";

export default function Experience({ experiences, theme }) {
  const [expandedExperience, setExpandedExperience] = useState({});
  return (
    <section
      id="experience"
      style={{
        padding: "5rem 0",
        background: theme.bg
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
            Work Experience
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

        <div style={{ position: "relative" }}>
          {/* Timeline line */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "0",
              bottom: "0",
              width: "2px",
              background: theme.accent,
              transform: "translateX(-50%)"
            }}
          />

          {experiences.map((exp, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "3rem",
                position: "relative"
              }}
            >
              {/* Timeline dot */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "16px",
                  height: "16px",
                  background: theme.accent,
                  borderRadius: "50%",
                  border: `4px solid ${theme.bg}`,
                  zIndex: 1
                }}
              />

              {/* Content */}
              <div
                style={{
                  width: "45%",
                  marginLeft: index % 2 === 0 ? "0" : "55%",
                  textAlign: index % 2 === 0 ? "right" : "left"
                }}
              >
                <div
                  style={{
                    background: theme.secondary,
                    padding: "2rem",
                    borderRadius: "12px",
                    boxShadow: `0 10px 30px ${theme.accent}10`,
                    border: `1px solid ${theme.border}`,
                    position: "relative"
                  }}
                >
                  {/* Arrow */}
                  <div
                    style={{
                      position: "absolute",
                      top: "2rem",
                      [index % 2 === 0 ? "right" : "left"]: "-10px",
                      width: "20px",
                      height: "20px",
                      background: theme.secondary,
                      border: `1px solid ${theme.border}`,
                      borderLeft: index % 2 === 0 ? "none" : `1px solid ${theme.border}`,
                      borderBottom: index % 2 === 0 ? "none" : `1px solid ${theme.border}`,
                      borderRight: index % 2 !== 0 ? "none" : `1px solid ${theme.border}`,
                      borderTop: index % 2 !== 0 ? "none" : `1px solid ${theme.border}`,
                      transform: index % 2 === 0 ? "rotate(45deg)" : "rotate(-135deg)"
                    }}
                  />

                  <div
                    style={{
                      color: theme.accent,
                      fontSize: "0.9rem",
                      fontWeight: "600",
                      marginBottom: "0.5rem"
                    }}
                  >
                    {exp.period}
                  </div>

                  <h3
                    style={{
                      fontSize: "1.3rem",
                      fontWeight: "700",
                      color: theme.text,
                      marginBottom: "0.5rem"
                    }}
                  >
                    {exp.title}
                  </h3>

                  <h4
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: "500",
                      color: theme.accent,
                      marginBottom: "1rem"
                    }}
                  >
                    {exp.company}
                  </h4>

                  {/* Job Summary */}
                  <p
                    style={{
                      color: theme.text,
                      opacity: 0.8,
                      lineHeight: "1.6",
                      marginBottom: "1rem",
                      fontSize: "0.95rem"
                    }}
                  >
                    {exp.details[0]} {/* Show first detail as summary */}
                  </p>

                  {/* Details Toggle Button */}
                  <button
                    onClick={() => setExpandedExperience(prev => ({
                      ...prev,
                      [index]: !prev[index]
                    }))}
                    style={{
                      background: "transparent",
                      border: `1px solid ${theme.accent}`,
                      color: theme.accent,
                      padding: "0.5rem 1rem",
                      borderRadius: "6px",
                      fontSize: "0.8rem",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      marginBottom: "1rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem"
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
                    {expandedExperience[index] ? "Hide Details" : "View Details"}
                    <span style={{ fontSize: "0.7rem" }}>
                      {expandedExperience[index] ? "▲" : "▼"}
                    </span>
                  </button>

                  {/* Expanded Details */}
                  {expandedExperience[index] && (
                    <ul
                      style={{
                        listStyle: "none",
                        padding: 0,
                        margin: "0 0 1.5rem 0",
                        animation: "fadeInUp 0.3s ease"
                      }}
                    >
                      {exp.details.slice(1).map((detail, i) => (
                        <li
                          key={i}
                          style={{
                            color: theme.text,
                            lineHeight: "1.6",
                            marginBottom: "0.5rem",
                            opacity: 0.8,
                            paddingLeft: "1rem",
                            position: "relative",
                            fontSize: "0.9rem"
                          }}
                        >
                          <span
                            style={{
                              position: "absolute",
                              left: "0",
                              color: theme.accent
                            }}
                          >
                            •
                          </span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.5rem",
                      justifyContent: index % 2 === 0 ? "flex-end" : "flex-start"
                    }}
                  >
                    {exp.tools.map((tool, i) => (
                      <span
                        key={i}
                        style={{
                          background: `${theme.accent}15`,
                          color: theme.accent,
                          padding: "0.25rem 0.75rem",
                          borderRadius: "12px",
                          fontSize: "0.8rem",
                          fontWeight: "500"
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
