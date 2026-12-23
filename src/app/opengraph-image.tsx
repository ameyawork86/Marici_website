import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
export const alt = "Marici: great software, no borders";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const font = (file: string) => readFile(join(process.cwd(), "public", "fonts", file));
  const [regular, semibold] = await Promise.all([font("poppins-0.ttf"), font("poppins-2.ttf")]);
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
        fontFamily: "Poppins",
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
    {
      ...size,
      fonts: [
        { name: "Poppins", data: regular, weight: 400, style: "normal" },
        { name: "Poppins", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
