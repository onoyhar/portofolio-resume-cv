import React from "react";

export default function Header({ name, position, photo }) {
  return (
    <header style={{
      background: "linear-gradient(135deg, #90caf9 0%, #e3f2fd 100%)",
      padding: "48px 0 32px 0",
      textAlign: "center",
      borderRadius: "0 0 32px 32px",
      marginBottom: 32
    }}>
      {photo && (
        <img
          src={photo}
          alt={name}
          style={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: 16,
            border: "4px solid #fff",
            boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
          }}
        />
      )}
      <h1 style={{ fontSize: 40, margin: 0, color: "#1a237e" }}>{name}</h1>
      <h2 style={{ fontSize: 22, fontWeight: 400, color: "#1976d2", margin: "8px 0 0 0" }}>{position}</h2>
    </header>
  );
}