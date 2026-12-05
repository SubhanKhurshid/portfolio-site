import { ImageResponse } from "next/og";
import { getPost } from "@/lib/content";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Post preview";

// The card LinkedIn / X show when a post link is shared.
export default async function Image({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#09090b", color: "#fafafa" }}>
        <div style={{ fontSize: 28, color: "#a1a1aa" }}>{`${site.name} · Writing`}</div>
        <div style={{ fontSize: post && post.title.length > 60 ? 56 : 68, fontWeight: 600, lineHeight: 1.15, letterSpacing: -1 }}>
          {post?.title ?? site.name}
        </div>
        <div style={{ fontSize: 26, color: "#a1a1aa" }}>{site.url.replace(/^https?:\/\//, "")}</div>
      </div>
    ),
    size
  );
}
