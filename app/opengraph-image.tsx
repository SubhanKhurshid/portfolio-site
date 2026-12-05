import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.name;

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#09090b", color: "#fafafa" }}>
        <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -1 }}>{site.name}</div>
        <div style={{ fontSize: 36, color: "#a1a1aa", marginTop: 16 }}>{site.title}</div>
        <div style={{ fontSize: 28, color: "#71717a", marginTop: 40, maxWidth: 900 }}>{site.description}</div>
      </div>
    ),
    size
  );
}
