import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "The Alpha Labs — More business. Less busywork.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const root = process.cwd();
  const [background, regular, bold, mono] = await Promise.all([
    // The home page hero artwork, flattened to PNG because ImageResponse
    // can't render WebP, masks or blurred shadows.
    readFile(join(root, "assets/og-background.png"), "base64"),
    readFile(join(root, "public/engineering/Inter_400Regular.woff")),
    readFile(join(root, "public/engineering/Inter_700Bold.woff")),
    readFile(join(root, "public/engineering/DMMono_400Regular.woff")),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 64px 64px",
        background: "#fafaf8",
        color: "#161716",
        fontFamily: "Inter",
      }}
    >
      <img
        src={`data:image/png;base64,${background}`}
        alt=""
        width={size.width}
        height={size.height}
        style={{ position: "absolute", top: 0, left: 0 }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 17,
          fontSize: 36,
          fontWeight: 700,
          letterSpacing: "-0.05em",
        }}
      >
        <svg width="54" height="44" viewBox="0 0 84 68">
          <path
            fill="#ff501c"
            d="M0 68 34 0h17L17 68Zm26 0L55 10l29 58H65L55 47 44 68Z"
          />
        </svg>
        The Alpha Labs
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: "DM Mono",
            fontSize: 19,
            letterSpacing: "0.075em",
            color: "#565855",
          }}
        >
          <div style={{ width: 12, height: 12, background: "#ff501c" }} />
          AI CONSULTING &amp; DEVELOPMENT
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 24,
            marginLeft: -4,
            fontSize: 66,
            fontWeight: 700,
            letterSpacing: "-0.038em",
            lineHeight: 1.15,
          }}
        >
          <div style={{ display: "flex" }}>
            More business<span style={{ color: "#ff501c" }}>.</span>
          </div>
          <div style={{ display: "flex" }}>
            Less busywork<span style={{ color: "#ff501c" }}>.</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 26,
            fontSize: 29,
            letterSpacing: "-0.02em",
            lineHeight: 1.4,
            color: "#565855",
          }}
        >
          <div>AI workflows and custom software</div>
          <div>for growing teams.</div>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: bold, weight: 700, style: "normal" },
        { name: "DM Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
