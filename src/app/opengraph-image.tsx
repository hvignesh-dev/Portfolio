import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getSiteUrl, site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, ${site.role}`;

const asset = (name: string) =>
  readFile(join(process.cwd(), "src/assets", name));

/** Name and role on the left, a picture of the hero's stack on the right. */
export default async function OpenGraphImage() {
  const [font, stack] = await Promise.all([
    asset("FamiljenGrotesk-SemiBold.ttf"),
    asset("stack.jpg"),
  ]);
  const { host } = new URL(getSiteUrl());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 72px",
          background: "#0e2b28",
          color: "#f2f5ee",
          fontFamily: "Familjen Grotesk",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={`data:image/jpeg;base64,${stack.toString("base64")}`}
          width={600}
          height={600}
          style={{ position: "absolute", right: 24, top: 15 }}
        />
        <div style={{ fontSize: 92, letterSpacing: -3.5, lineHeight: 1 }}>
          {site.name}
        </div>
        <div style={{ fontSize: 40, marginTop: 22, letterSpacing: -0.6 }}>
          {site.role}
        </div>
        {!host.startsWith("localhost") && (
          <div style={{ fontSize: 28, marginTop: 44, color: "#a9bdb6" }}>
            {host}
          </div>
        )}
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Familjen Grotesk",
          data: font,
          weight: 600,
          style: "normal",
        },
      ],
    },
  );
}
