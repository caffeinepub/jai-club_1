import { useEffect, useState } from "react";

export default function App() {
  const [timeLeft, setTimeLeft] = useState(30);
  const [done, setDone] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (done) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setDone(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [done]);

  const progress = ((30 - timeLeft) / 30) * 100;
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="systum-page">
      <div className="systum-container">
        {/* Circular Profile Image */}
        <div className="profile-ring-wrapper">
          <svg
            className="ring-svg"
            viewBox="0 0 120 120"
            width="120"
            height="120"
            role="img"
            aria-label="Countdown progress ring"
          >
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="#1a1a1a"
              strokeWidth="4"
            />
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="#ff004f"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 60 60)"
              style={{ transition: "stroke-dashoffset 0.8s ease" }}
            />
          </svg>
          <img
            src="/assets/generated/systum-hang-profile-transparent.dim_300x300.png"
            alt="Systum Hang"
            className="profile-img"
          />
        </div>

        {/* Title */}
        <h1 className="systum-title">Systum Hang 🔥</h1>

        {/* Timer */}
        <div
          data-ocid="timer.panel"
          className={`systum-timer${done ? " timer-done" : timeLeft <= 10 ? " timer-urgent" : ""}`}
        >
          {done ? "Time's Up!" : timeLeft}
        </div>

        {/* Telegram Button */}
        <a
          data-ocid="telegram.primary_button"
          href="https://t.me/+tpRSKPExj7kyNDE1"
          target="_blank"
          rel="noopener noreferrer"
          className="telegram-btn"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            background: hovered ? "#ff3366" : "#ff004f",
          }}
        >
          Join Telegram 🚀
        </a>

        {/* Footer text */}
        <div className="access-footer">Limited Access ⚡ जल्दी join करो</div>
      </div>

      {/* Branding footer */}
      <footer className="branding-footer">
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="caffeine-link"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
