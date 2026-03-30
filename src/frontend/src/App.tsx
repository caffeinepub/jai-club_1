export default function App() {
  return (
    <div
      style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#121212",
        color: "#ffffff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        margin: 0,
      }}
    >
      <div
        style={{
          textAlign: "center",
          backgroundColor: "#1e1e1e",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
          maxWidth: "400px",
          width: "90%",
          border: "1px solid #333",
        }}
      >
        <h1
          style={{ color: "#ffcc00", marginBottom: "10px", fontSize: "28px" }}
        >
          JAI CLUB
        </h1>
        <p style={{ color: "#aaa", fontSize: "16px", marginBottom: "30px" }}>
          Join now and start your journey with us!
        </p>

        <a
          href="https://www.jaiclub18.com/#/register?invitationCode=34656192075"
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-block",
            background: "linear-gradient(135deg, #ff9900, #ff5500)",
            color: "white",
            textDecoration: "none",
            padding: "15px 35px",
            fontSize: "18px",
            fontWeight: "bold",
            borderRadius: "30px",
            transition: "all 0.3s ease",
            boxShadow: "0 4px 15px rgba(255,85,0,0.3)",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.transform = "translateY(-3px)";
            el.style.boxShadow = "0 6px 20px rgba(255,85,0,0.5)";
            el.style.background = "linear-gradient(135deg, #ffaa11, #ff6611)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.transform = "translateY(0)";
            el.style.boxShadow = "0 4px 15px rgba(255,85,0,0.3)";
            el.style.background = "linear-gradient(135deg, #ff9900, #ff5500)";
          }}
          onMouseDown={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseUp={(e) => {
            e.currentTarget.style.transform = "translateY(-3px)";
          }}
        >
          Register Now
        </a>

        <div style={{ marginTop: "25px", fontSize: "12px", color: "#666" }}>
          &copy; 2026 Jai Club. All Rights Reserved.
        </div>
      </div>
    </div>
  );
}
