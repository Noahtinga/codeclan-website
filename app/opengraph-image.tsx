import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Codeclan: wij bouwen software, en de teams die het maken";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logos/codeclan-cirkel.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(circle at 85% 10%, #3b2a14 0%, #0d2122 45%, #071415 100%)",
          color: "#E8EFEE",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <img src={logoSrc} width={92} height={92} alt="" />
          <div style={{ display: "flex", fontSize: 52, fontWeight: 700 }}>
            code<span style={{ color: "#E99836" }}>clan</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05 }}>Wij bouwen software.</div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.05, color: "#E99836" }}>
            En de teams die het maken.
          </div>
          <div style={{ fontSize: 32, color: "#8FA5A6", marginTop: 28 }}>
            Software · Team as a Service · Detachering · Consultancy
          </div>
        </div>
      </div>
    ),
    size
  );
}
