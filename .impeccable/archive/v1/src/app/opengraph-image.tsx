import { ImageResponse } from "next/og";
export const alt = "Marici — Great software. No borders.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#fff1ec",
        color: "#1b1b1b",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <div style={{ fontSize: 34, marginBottom: 38, display: "flex" }}>
        marici
      </div>
      <div
        style={{
          fontSize: 76,
          fontWeight: 600,
          lineHeight: 1.1,
          display: "flex",
        }}
      >
        Great software.
      </div>
      <div
        style={{
          fontSize: 76,
          fontWeight: 600,
          lineHeight: 1.1,
          display: "flex",
        }}
      >
        No borders.
      </div>
      <div style={{ fontSize: 23, marginTop: 32, display: "flex" }}>
        Remote engineering, built around your team.
      </div>
      <div
        style={{
          position: "absolute",
          right: -95,
          top: 110,
          width: 440,
          height: 440,
          border: "90px solid #ff5433",
          borderRadius: "50%",
          display: "flex",
        }}
      />
    </div>,
    size,
  );
}
