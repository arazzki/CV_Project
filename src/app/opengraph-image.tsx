import { ImageResponse } from "next/og";

export const alt = "Muhammad Ariq Azzaki — Full-stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// ImageResponse cannot read CSS variables, so the theme tokens are repeated here.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#0c0c0c",
          color: "#e8e8e8",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#34d399" }}>Ariq Azzki.</div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, marginTop: 32 }}>Muhammad Ariq Azzaki</div>
        <div style={{ display: "flex", fontSize: 36, color: "#a1a1aa", marginTop: 24 }}>
          Full-stack Developer · S1 Teknologi Informasi, Universitas Telkom
        </div>
      </div>
    ),
    size,
  );
}
