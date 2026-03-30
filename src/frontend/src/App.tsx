import { useState } from "react";

export default function App() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#1a1a1a",
        color: "#ffffff",
        textAlign: "center",
        margin: 0,
        padding: 0,
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          maxWidth: "500px",
          margin: "100px auto",
          backgroundColor: "#2c2c2c",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.5)",
        }}
      >
        <h1 style={{ color: "#ffd700", marginBottom: "10px" }}>
          Welcome to Jai Club
        </h1>
        <p style={{ fontSize: "16px", color: "#cccccc", marginBottom: "30px" }}>
          Apna account banayein aur exclusive benefits ka fayda uthayein.
        </p>
        <a
          href="https://www.jaiclub18.com/#/register?invitationCode=34656192075"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            textDecoration: "none",
            backgroundColor: hovered ? "#ffcc00" : "#ffd700",
            color: "#1a1a1a",
            padding: "15px 30px",
            fontSize: "18px",
            fontWeight: "bold",
            borderRadius: "5px",
            transition: "background 0.3s ease",
            boxShadow: hovered ? "0px 0px 10px #ffd700" : "none",
          }}
          onMouseOver={() => setHovered(true)}
          onMouseOut={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          Register Now
        </a>
      </div>
    </div>
  );
}
