import { ImageResponse } from "next/og";

export const alt = "Nguyen Thi Trang | Business Analyst Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#14352A", color: "#FFFFFF" }}>
        <div style={{ fontSize: 28, color: "#B4DBC3", letterSpacing: 6 }}>BUSINESS ANALYST PORTFOLIO</div>
        <div style={{ fontSize: 76, marginTop: 24 }}>Nguyen Thi Trang</div>
        <div style={{ fontSize: 32, marginTop: 32, color: "#B4DBC3" }}>Understand the problem. Define the needs. Deliver the right solution.</div>
      </div>
    ),
    size,
  );
}
