import React from "react";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function Hero({ data, theme }) {
  const generatePDF = async () => {
    try {
      // Show loading state
      const originalText = document.querySelector('.pdf-btn-text');
      if (originalText) originalText.textContent = 'Generating PDF...';
      
      // Hide navbar and decorative elements for PDF
      const navbar = document.querySelector('nav');
      const decorativeElements = document.querySelectorAll('[style*="blur"]');
      
      if (navbar) navbar.style.display = 'none';
      decorativeElements.forEach(el => el.style.display = 'none');
      
      // Configure canvas options for better quality
      const options = {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: window.innerWidth,
        height: document.documentElement.scrollHeight
      };
      
      // Capture the entire page
      const canvas = await html2canvas(document.body, options);
      const imgData = canvas.toDataURL('image/png');
      
      // Create PDF
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });
      
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 295; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;
      
      // Add first page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      // Add additional pages if needed
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      // Save PDF
      pdf.save(`${data.name.replace(/\s+/g, '_')}_CV_Resume.pdf`);
      
      // Restore elements
      if (navbar) navbar.style.display = '';
      decorativeElements.forEach(el => el.style.display = '');
      
      // Restore button text
      if (originalText) originalText.textContent = 'Download CV/Resume';
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Sorry, there was an error generating the PDF. Please try again.');
      
      // Restore button text on error
      const originalText = document.querySelector('.pdf-btn-text');
      if (originalText) originalText.textContent = 'Download CV/Resume';
    }
  };
  return (
    <section
      className="hero-section"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(135deg, ${theme.accent}15, ${theme.secondary})`,
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Background decorative elements */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "10%",
          width: "300px",
          height: "300px",
          background: `${theme.accent}10`,
          borderRadius: "50%",
          filter: "blur(40px)"
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          left: "10%",
          width: "200px",
          height: "200px",
          background: `${theme.accent}08`,
          borderRadius: "50%",
          filter: "blur(30px)"
        }}
      />

      <div
        className="hero-grid"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 2rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
          minHeight: "80vh"
        }}
      >
        {/* Left Side - Profile Image */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            position: "relative"
          }}
        >
          {/* Outer decorative ring */}
          <div
            className="hero-photo-outer"
            style={{
              width: "380px",
              height: "380px",
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${theme.accent}20, ${theme.accent}10)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              animation: "float 6s ease-in-out infinite"
            }}
          >
            {/* Inner photo container */}
            <div
              style={{
                width: "340px",
                height: "340px",
                borderRadius: "50%",
                background: `linear-gradient(135deg, ${theme.accent}, ${theme.accent}90)`,
                padding: "8px",
                boxShadow: `0 25px 50px ${theme.accent}40, 0 0 0 1px ${theme.accent}20`,
                position: "relative",
                overflow: "hidden"
              }}
            >
              {/* Actual photo */}
              <img
                src="/profile-photo.jpeg"
                alt="Haryono - DevOps Engineer"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  objectFit: "cover",
                  objectPosition: "center",
                  filter: "contrast(1.1) saturate(1.1)",
                  transition: "all 0.3s ease"
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = "scale(1.05)";
                  e.target.style.filter = "contrast(1.2) saturate(1.2) brightness(1.1)";
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = "scale(1)";
                  e.target.style.filter = "contrast(1.1) saturate(1.1)";
                }}
              />
              
              {/* Professional overlay badge */}
              <div
                style={{
                  position: "absolute",
                  bottom: "8%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "rgba(255,255,255,0.95)",
                  color: theme.accent,
                  padding: "0.75rem 1.5rem",
                  borderRadius: "25px",
                  fontSize: "0.9rem",
                  fontWeight: "700",
                  boxShadow: `0 10px 20px ${theme.accent}30`,
                  backdropFilter: "blur(10px)",
                  border: `1px solid ${theme.accent}20`
                }}
              >
                DevOps Engineer
              </div>
            </div>
            
            {/* Floating decoration dots */}
            <div
              style={{
                position: "absolute",
                top: "15%",
                right: "15%",
                width: "12px",
                height: "12px",
                background: theme.accent,
                borderRadius: "50%",
                animation: "pulse 2s ease-in-out infinite"
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "25%",
                left: "10%",
                width: "8px",
                height: "8px",
                background: `${theme.accent}80`,
                borderRadius: "50%",
                animation: "pulse 2.5s ease-in-out infinite"
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "20%",
                right: "8%",
                width: "10px",
                height: "10px",
                background: `${theme.accent}60`,
                borderRadius: "50%",
                animation: "pulse 3s ease-in-out infinite"
              }}
            />
          </div>
        </div>

        {/* Right Side - Hero Content */}
        <div style={{ textAlign: "left" }}>
          <h1
            className="hero-title"
            style={{
              fontSize: "3.5rem",
              fontWeight: "700",
              margin: "0 0 1rem 0",
              background: `linear-gradient(135deg, ${theme.text}, ${theme.accent})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              lineHeight: "1.2"
            }}
          >
            {data.name}
          </h1>
          
          <p
            className="hero-subtitle"
            style={{
              fontSize: "1.5rem",
              color: theme.accent,
              fontWeight: "500",
              margin: "0 0 2rem 0"
            }}
          >
            DevOps Engineer & Cloud Architect
          </p>

          <p
            className="hero-description"
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.6",
              color: theme.text,
              margin: "0 0 2rem 0",
              opacity: 0.8
            }}
          >
            {data.summary}
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              alignItems: "center",
              marginBottom: "2rem"
            }}
          >
            <span style={{ color: theme.accent }}>📍</span>
            <span>{data.location}</span>
          </div>

          <div className="hero-buttons" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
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
            >
              Get In Touch
            </button>
            
            <button
              onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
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
            >
              View Projects
            </button>
            
            <button
              onClick={generatePDF}
              style={{
                background: "linear-gradient(135deg, #10b981, #059669)",
                color: "white",
                border: "none",
                padding: "1rem 2rem",
                borderRadius: "50px",
                fontSize: "1rem",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: `0 10px 20px rgba(16, 185, 129, 0.3)`,
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}
              onMouseOver={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = `0 15px 25px rgba(16, 185, 129, 0.4)`;
              }}
              onMouseOut={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = `0 10px 20px rgba(16, 185, 129, 0.3)`;
              }}
            >
              <span>📄</span>
              <span className="pdf-btn-text">Download CV/Resume</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
