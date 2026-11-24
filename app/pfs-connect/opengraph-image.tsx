import { ImageResponse } from "next/og";

// PLACEHOLDER share image (brand colors + text). Replace with a designed
// 1200x630 graphic when available.
export const alt = "PFS Connect: The Right Tools. Connected. Supported.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: 80,
          background: "linear-gradient(135deg, rgb(8,15,30) 0%, rgb(14,55,105) 60%, rgb(23,84,154) 100%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 28, color: "rgb(56,189,248)", letterSpacing: 1 }}>
          Paige Financial Services
        </div>
        <div style={{ fontSize: 120, fontWeight: 800, marginTop: 16 }}>PFS Connect</div>
        <div style={{ fontSize: 44, marginTop: 16, color: "rgb(99,210,255)" }}>
          The Right Tools. Connected. Supported.
        </div>
        <div style={{ fontSize: 30, marginTop: 32, color: "rgb(148,172,209)" }}>
          Software selection, migration, integration and training
        </div>
      </div>
    ),
    size,
  );
}
