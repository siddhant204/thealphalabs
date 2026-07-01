import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "The Alpha Labs - Precision-Engineered Technology";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui",
        }}
      >
        {/* Grid pattern overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Orange glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(245,166,35,0.15) 0%, transparent 70%)",
          }}
        />

        {/* Alpha Symbol */}
        <svg
          width="120"
          height="120"
          viewBox="0 0 100 100"
          style={{ marginBottom: 32 }}
        >
          <defs>
            <linearGradient id="ogGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5a623" />
              <stop offset="100%" stopColor="#e67e22" />
            </linearGradient>
          </defs>
          <path
            d="M50 10 L15 90 L30 90 L40 65 L60 65 L70 90 L85 90 L50 10 Z M45 52 L50 35 L55 52 L45 52 Z"
            fill="url(#ogGradient)"
          />
          <path
            d="M25 72 L75 72"
            stroke="url(#ogGradient)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>

        {/* Company Name */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: -1,
          }}
        >
          <span style={{ color: "#f5f5f5" }}>The Alpha</span>
          <span style={{ color: "#f5a623", marginLeft: 16 }}>Labs</span>
        </div>

        {/* Tagline */}
        <div
          style={{
            marginTop: 24,
            fontSize: 24,
            color: "#888",
            letterSpacing: 1,
          }}
        >
          Precision-Engineered Technology
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
