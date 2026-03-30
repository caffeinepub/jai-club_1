import { useState } from "react";

export default function App() {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [hoverLogin, setHoverLogin] = useState(false);

  function handleLogin() {
    alert("Demo login hai — backend add karna padega");
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <img
          src="/assets/generated/jai-club-logo-transparent.dim_300x300.png"
          alt="Jai Club Logo"
          className="logo-glow"
          style={{ width: 180, marginBottom: 15 }}
        />

        <h1
          style={{
            marginBottom: 20,
            fontSize: 28,
            fontWeight: "bold",
            color: "white",
          }}
        >
          Jai Club Login
        </h1>

        <div className="login-card">
          <input
            data-ocid="login.input"
            type="text"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="login-input"
          />
          <input
            data-ocid="password.input"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
          />

          <button
            type="button"
            data-ocid="login.primary_button"
            onClick={handleLogin}
            onMouseEnter={() => setHoverLogin(true)}
            onMouseLeave={() => setHoverLogin(false)}
            style={{
              width: "95%",
              padding: "12px",
              border: "none",
              borderRadius: 8,
              background: hoverLogin ? "#ff2e00" : "#ff512f",
              color: "white",
              fontSize: 16,
              cursor: "pointer",
              transition: "background 0.3s",
              marginTop: 8,
            }}
          >
            Login
          </button>

          <a
            data-ocid="register.link"
            href="https://www.jaiclub18.com/#/register?invitationCode=34656192075"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              marginTop: 15,
              display: "block",
              color: "#007bff",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Register Now
          </a>
        </div>
      </div>

      <footer
        style={{
          marginTop: "auto",
          padding: "16px",
          fontSize: 12,
          color: "rgba(255,255,255,0.4)",
          textAlign: "center",
        }}
      >
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none" }}
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
