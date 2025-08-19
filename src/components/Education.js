import React from "react";

export default function Education({ education, theme }) {
  return (
    <section
      id="education"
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
            Education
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
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          {education.map((edu, index) => (
            <div
              key={index}
              style={{
                background: theme.secondary,
                borderRadius: "16px",
                padding: "3rem",
                border: `1px solid ${theme.border}`,
                boxShadow: `0 10px 30px ${theme.accent}10`,
                maxWidth: "600px",
                width: "100%",
                textAlign: "center",
                position: "relative",
                overflow: "hidden"
              }}
            >
              {/* Background decoration */}
              <div
                style={{
                  position: "absolute",
                  top: "-30%",
                  left: "-30%",
                  width: "200px",
                  height: "200px",
                  background: `${theme.accent}05`,
                  borderRadius: "50%",
                  filter: "blur(30px)"
                }}
              />

              {/* Education Icon */}
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}80)`,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "2rem",
                  color: "white",
                  margin: "0 auto 2rem auto",
                  boxShadow: `0 10px 20px ${theme.accent}30`
                }}
              >
                🎓
              </div>

              <h3
                style={{
                  fontSize: "1.6rem",
                  fontWeight: "700",
                  color: theme.text,
                  marginBottom: "0.5rem"
                }}
              >
                {edu.degree}
              </h3>

              <h4
                style={{
                  fontSize: "1.3rem",
                  fontWeight: "600",
                  color: theme.accent,
                  marginBottom: "1rem"
                }}
              >
                {edu.school}
              </h4>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  background: `${theme.accent}15`,
                  color: theme.accent,
                  padding: "0.75rem 1.5rem",
                  borderRadius: "25px",
                  fontSize: "1rem",
                  fontWeight: "600"
                }}
              >
                📅 {edu.period}
              </div>

              {/* Additional Education Info */}
              <div
                style={{
                  marginTop: "2rem",
                  padding: "1.5rem",
                  background: theme.bg,
                  borderRadius: "12px",
                  border: `1px solid ${theme.border}`
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center" }}>
                  <div>
                    <div style={{ fontSize: "0.8rem", color: theme.text, opacity: 0.6, marginBottom: "0.5rem" }}>
                      FIELD
                    </div>
                    <div style={{ fontSize: "0.9rem", color: theme.accent, fontWeight: "600" }}>
                      Information Systems
                    </div>
                  </div>
                  
                  <div>
                    <div style={{ fontSize: "0.8rem", color: theme.text, opacity: 0.6, marginBottom: "0.5rem" }}>
                      DURATION
                    </div>
                    <div style={{ fontSize: "0.9rem", color: theme.accent, fontWeight: "600" }}>
                      5+ Years
                    </div>
                  </div>
                  
                  <div>
                    <div style={{ fontSize: "0.8rem", color: theme.text, opacity: 0.6, marginBottom: "0.5rem" }}>
                      FOCUS
                    </div>
                    <div style={{ fontSize: "0.9rem", color: theme.accent, fontWeight: "600" }}>
                      IT Systems
                    </div>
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
