import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

// Social share preview (LinkedIn, WhatsApp, X, Facebook). Built once at build time.
export const alt = `${profile.name}, digital marketer in Kerala`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // The share-image renderer can't read .webp, so use the hero JPEG.
  const jpeg = await readFile(
    join(process.cwd(), "public/images/hero-portrait.jpg")
  );
  const src = `data:image/jpeg;base64,${jpeg.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "radial-gradient(circle at 80% 30%, #3a0716 0%, #09090c 60%)",
          color: "#f8f7fa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 0 64px 72px",
            width: 700,
          }}
        >
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
            shiyas<span style={{ color: "#f01d4a" }}>.</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.02 }}>
              Turning attention
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 84,
                fontWeight: 700,
                lineHeight: 1.02,
              }}
            >
              into&nbsp;<span style={{ color: "#ff6689" }}>growth.</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 26,
              color: "#aaa6b1",
            }}
          >
            <span style={{ color: "#f8f7fa", fontWeight: 600 }}>
              {profile.name}
            </span>
            <span>SEO · GEO · Social · Performance marketing</span>
          </div>
        </div>
        <img
          src={src}
          alt=""
          width={500}
          height={630}
          style={{ objectFit: "cover", objectPosition: "50% 40%" }}
        />
      </div>
    ),
    size
  );
}
