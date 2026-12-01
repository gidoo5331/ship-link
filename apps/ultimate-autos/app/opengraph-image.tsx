import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import path from "node:path"

// The picture shown when the site is shared on WhatsApp, Facebook, etc.
export const alt = "Ultimate Autos — Buy, sell, rent or import your next car"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const dataUrl = async (file: string, type: string) =>
  `data:${type};base64,${(await readFile(path.join(process.cwd(), "public", file))).toString("base64")}`

export default async function OpengraphImage() {
  const [logo, car] = await Promise.all([
    dataUrl("images/company/logo.png", "image/png"),
    dataUrl("images/hero/hero-car.png", "image/png"),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "linear-gradient(135deg, #f4f7fc 0%, #e9effa 100%)",
          color: "#0a2463",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logo} width={84} height={86} alt="" />
          <div style={{ display: "flex", flexDirection: "column", fontSize: 34, fontWeight: 800, lineHeight: 1 }}>
            <span>ULTIMATE</span>
            <span style={{ color: "#1946b8" }}>AUTOS</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 560 }}>
            <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.05 }}>Buy, sell, rent or import your next car.</div>
            <div style={{ marginTop: 20, fontSize: 26, color: "#46557a" }}>East Legon, Accra · 0248890977</div>
          </div>
          <img src={car} width={560} height={223} alt="" />
        </div>
      </div>
    ),
    size
  )
}
