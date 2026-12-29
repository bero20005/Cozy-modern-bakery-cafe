import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { copy } from "@/content/en/copy";

export const alt = copy.seo.shareImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fonts = join(process.cwd(), "src/assets/fonts");
const photoPath = join(process.cwd(), "public/images/og-image.jpg");

/** Uses public/images/og-image.jpg when present, otherwise draws a branded card. */
export default async function ShareImage() {
  if (existsSync(photoPath)) {
    const photo = `data:image/jpeg;base64,${(await readFile(photoPath)).toString("base64")}`;
    return new ImageResponse(
      <img src={photo} alt="" width={size.width} height={size.height} style={{ objectFit: "cover" }} />,
      size,
    );
  }

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#1a1715", color: "#f5f1ec", fontFamily: "Manrope" }}>
        <div style={{ width: 28, background: "#b8522a" }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px" }}>
          <div style={{ fontSize: 40, fontWeight: 600 }}>{site.name}</div>
          <div style={{ fontSize: 92, fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.035em", maxWidth: 900 }}>
            {copy.hero.title}
          </div>
          <div style={{ fontSize: 32, fontWeight: 500, color: "#e58a5e" }}>{`Bakery and cafe, ${site.address.city}`}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", weight: 500, data: await readFile(join(fonts, "manrope-latin-500.ttf")) },
        { name: "Manrope", weight: 600, data: await readFile(join(fonts, "manrope-latin-600.ttf")) },
      ],
    },
  );
}
