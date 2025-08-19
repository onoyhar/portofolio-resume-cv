import React, { useState } from "react";
import cv from "./data/cv.json";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const theme = {
    bg: darkMode ? "#0f0f23" : "#ffffff",
    text: darkMode ? "#e2e8f0" : "#2d3748",
    accent: "#667eea",
    secondary: darkMode ? "#1a202c" : "#f7fafc",
    border: darkMode ? "#2d3748" : "#e2e8f0"
  };

  return (
    <div
      style={{
        background: theme.bg,
        color: theme.text,
        minHeight: "100vh",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        transition: "all 0.3s ease"
      }}
    >
      <Navbar theme={theme} darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero data={cv} theme={theme} />
      <About data={cv} theme={theme} />
      <Experience experiences={cv.experiences} theme={theme} />
      <Projects projects={cv.projects} theme={theme} />
      <Education education={cv.education} theme={theme} />
      <Contact data={cv} theme={theme} />
    </div>
  );
}

export default App;
