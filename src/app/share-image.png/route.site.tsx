// Built only when the site's url is set. See pageExtensions in next.config.ts.
import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { shareImage } from "@/lib/metadata";
import { firstWord, siteConfig } from "@/site.config";

export const dynamic = "force-static";

// The image renderer can't read the .woff2 files that next/font downloads.
const font = (weight: 400 | 700) => ({
  name: "Familjen Grotesk",
  weight,
  data: fs.readFileSync(
    path.join(
      process.cwd(),
      `node_modules/@fontsource/familjen-grotesk/files/familjen-grotesk-latin-${weight}-normal.woff`,
    ),
  ),
});

export function GET() {
  const { author, name } = siteConfig;
  const first = firstWord(name);
  const ink = "#0b1f3f";
  const marker = "#ffdf3d";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#ffffff",
          color: ink,
          fontFamily: "Familjen Grotesk",
        }}
      >
        <div style={{ display: "flex", fontSize: 48, fontWeight: 700 }}>
          {first && (
            <div style={{ background: marker, padding: "0 2px 0 8px" }}>{first}</div>
          )}
          <div>{name.slice(first.length)}</div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 116,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: "-0.035em",
          }}
        >
          <div>AI guides you can</div>
          {/* The gap keeps the highlight clear of the letters above it. */}
          <div style={{ display: "flex", marginTop: 28 }}>
            <div style={{ background: marker, padding: "0 20px 8px", marginRight: 28 }}>
              put to work
            </div>
            <div>today</div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            borderTop: `3px solid ${ink}`,
            paddingTop: 24,
            fontSize: 32,
          }}
        >
          For small businesses and new developers, by {author.name}
        </div>
      </div>
    ),
    { width: shareImage.width, height: shareImage.height, fonts: [font(400), font(700)] },
  );
}
