import { ImageResponse } from "next/og";
export const alt = "The Alpha Labs — Custom software. Built to scale.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#fafaf8",
        color: "#161716",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 22,
          fontSize: 38,
          fontWeight: 700,
        }}
      >
        <svg width="64" height="52" viewBox="0 0 84 68">
          <path
            fill="#ff501c"
            d="M0 68 34 0h17L17 68Zm26 0L55 10l29 58H65L55 47 44 68Z"
          />
        </svg>
        The Alpha Labs
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 94,
          fontWeight: 700,
          letterSpacing: -5,
          lineHeight: 1.02,
          marginTop: 65,
        }}
      >
        Custom software.
        <div style={{ display: "flex" }}>
          Built to scale<span style={{ color: "#ff501c" }}>.</span>
        </div>
      </div>
      <div style={{ fontSize: 27, color: "#565855", marginTop: 26 }}>
        Digital products, AI workflows and connected systems.
      </div>
    </div>,
    size,
  );
}
