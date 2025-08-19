import React from "react";

export default function Contact({ data, theme }) {
  const contactMethods = [
    { icon: "📧", label: "Email", value: data.email, link: `mailto:${data.email}` },
    { icon: "📱", label: "Phone", value: data.phone, link: `tel:${data.phone}` },
    { icon: "💼", label: "LinkedIn", value: data.linkedin, link: `https://linkedin.com/in/${data.linkedin.replace('@', '')}` },
    { icon: "📍", label: "Location", value: data.location, link: null }
  ];

  return (
    <section
      id="contact"
      style={{
        padding: "5rem 0",
        background: `linear-gradient(135deg, ${theme.accent}10, ${theme.secondary})`,
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Background decorations */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          width: "300px",
          height: "300px",
          background: `${theme.accent}08`,
          borderRadius: "50%",
          filter: "blur(40px)"
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "5%",
          width: "200px",
          height: "200px",
          background: `${theme.accent}06`,
          borderRadius: "50%",
          filter: "blur(30px)"
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 2rem",
          position: "relative",
          zIndex: 1
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: "700",
              color: theme.text,
              marginBottom: "1rem"
            }}
          >
            Let's Work Together
          </h2>
          <div
            style={{
              width: "60px",
              height: "4px",
              background: theme.accent,
              margin: "0 auto 2rem auto",
              borderRadius: "2px"
            }}
          />
          <p
            style={{
              fontSize: "1.2rem",
              color: theme.text,
              opacity: 0.8,
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: "1.6"
            }}
          >
            Ready to bring your DevOps and cloud infrastructure projects to the next level? 
            Let's discuss how we can work together.
          </p>
        </div>

        <div
          className="contact-methods-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
            marginBottom: "3rem"
          }}
        >
          {contactMethods.map((method, index) => (
            <div
              key={index}
              style={{
                background: theme.bg,
                borderRadius: "16px",
                padding: "2rem",
                border: `1px solid ${theme.border}`,
                boxShadow: `0 10px 30px ${theme.accent}08`,
                textAlign: "center",
                transition: "all 0.3s ease",
                cursor: method.link ? "pointer" : "default"
              }}
              onClick={() => method.link && window.open(method.link, '_blank')}
              onMouseOver={(e) => {
                if (method.link) {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = `0 20px 40px ${theme.accent}15`;
                }
              }}
              onMouseOut={(e) => {
                if (method.link) {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = `0 10px 30px ${theme.accent}08`;
                }
              }}
            >
              <div
                style={{
                  fontSize: "3rem",
                  marginBottom: "1rem"
                }}
              >
                {method.icon}
              </div>
              
              <h3
                style={{
                  fontSize: "1.2rem",
                  fontWeight: "600",
                  color: theme.text,
                  marginBottom: "0.5rem"
                }}
              >
                {method.label}
              </h3>
              
              <p
                style={{
                  fontSize: "1rem",
                  color: method.link ? theme.accent : theme.text,
                  fontWeight: method.link ? "500" : "400",
                  margin: 0,
                  wordBreak: "break-word"
                }}
              >
                {method.value}
              </p>

              {method.link && (
                <div
                  style={{
                    marginTop: "1rem",
                    fontSize: "0.8rem",
                    color: theme.accent,
                    opacity: 0.7
                  }}
                >
                  Click to {method.label === 'Email' ? 'send email' : 
                           method.label === 'Phone' ? 'call' : 'connect'}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div
          style={{
            textAlign: "center",
            background: theme.bg,
            padding: "3rem 2rem",
            borderRadius: "20px",
            border: `1px solid ${theme.border}`,
            boxShadow: `0 10px 30px ${theme.accent}10`
          }}
        >
          <h3
            style={{
              fontSize: "1.8rem",
              fontWeight: "700",
              color: theme.text,
              marginBottom: "1rem"
            }}
          >
            Ready to Start Your Project?
          </h3>
          
          <p
            style={{
              fontSize: "1rem",
              color: theme.text,
              opacity: 0.8,
              marginBottom: "2rem",
              lineHeight: "1.6"
            }}
          >
            I'm currently available for DevOps consulting, cloud migration projects, 
            and infrastructure automation initiatives.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => window.open(`mailto:${data.email}`, '_blank')}
              style={{
                background: theme.accent,
                color: "white",
                border: "none",
                padding: "1rem 2rem",
                borderRadius: "50px",
                fontSize: "1rem",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: `0 10px 20px ${theme.accent}30`
              }}
              onMouseOver={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = `0 15px 25px ${theme.accent}40`;
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = `0 10px 20px ${theme.accent}30`;
              }}
            >
              Send Message
            </button>
            
            <button
              onClick={() => window.open(`https://linkedin.com/in/${data.linkedin.replace('@', '')}`, '_blank')}
              style={{
                background: "transparent",
                color: theme.text,
                border: `2px solid ${theme.border}`,
                padding: "1rem 2rem",
                borderRadius: "50px",
                fontSize: "1rem",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
              onMouseOver={(e) => {
                e.target.style.borderColor = theme.accent;
                e.target.style.color = theme.accent;
              }}
              onMouseOut={(e) => {
                e.target.style.borderColor = theme.border;
                e.target.style.color = theme.text;
              }}
            >
              Connect on LinkedIn
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
