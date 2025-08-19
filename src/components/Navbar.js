import React from "react";

export default function Navbar({ theme, darkMode, setDarkMode }) {
  const navItems = ["About", "Experience", "Projects", "Education", "Contact"];

  const scrollToSection = (section) => {
    const element = document.getElementById(section.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        background: darkMode ? "rgba(15, 15, 35, 0.95)" : "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(10px)",
        borderBottom: `1px solid ${theme.border}`,
        zIndex: 1000,
        padding: "1rem 0"
      }}
    >
      <div
        className="navbar-container"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 2rem"
        }}
      >
        <div
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: theme.accent
          }}
        >
          Haryono
        </div>

        <div className="navbar-items" style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              style={{
                background: "none",
                border: "none",
                color: theme.text,
                cursor: "pointer",
                fontSize: "0.95rem",
                transition: "color 0.3s ease",
                padding: "0.5rem 1rem",
                borderRadius: "6px"
              }}
              onMouseOver={(e) => (e.target.style.color = theme.accent)}
              onMouseOut={(e) => (e.target.style.color = theme.text)}
            >
              {item}
            </button>
          ))}

          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              background: theme.accent,
              color: "white",
              border: "none",
              borderRadius: "6px",
              padding: "0.5rem 1rem",
              cursor: "pointer",
              fontSize: "0.9rem",
              transition: "all 0.3s ease"
            }}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  );
}
