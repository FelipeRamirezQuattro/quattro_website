import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { brandColors } from "@/lib/brandColors";

export const alt = "PFS Connect: The Right Tools. Connected. Supported.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(
    path.join(
      process.cwd(),
      "public/logo/pfs-connect-horizontal-for-dark-background.svg",
    ),
    "base64",
  );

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
          background: `linear-gradient(135deg, ${brandColors.darkBackground} 0%, ${brandColors.navy} 64%, ${brandColors.darkSurface} 100%)`,
          color: brandColors.darkText,
        }}
      >
        <img
          src={`data:image/svg+xml;base64,${logo}`}
          alt="PFS Connect"
          width={520}
          height={120}
          style={{ objectFit: "contain", objectPosition: "left center" }}
        />
        <div style={{ fontSize: 28, color: brandColors.darkBlue, letterSpacing: 1, marginTop: 36 }}>
          Paige Financial Services
        </div>
        <div style={{ fontSize: 44, marginTop: 16, color: brandColors.darkOrange }}>
          The Right Tools. Connected. Supported.
        </div>
        <div style={{ fontSize: 30, marginTop: 32, color: brandColors.darkMutedText }}>
          Software selection, migration, integration and training
        </div>
      </div>
    ),
    size,
  );
}
