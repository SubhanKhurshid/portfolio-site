import { NextRequest, NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import { isAdmin } from "@/lib/auth";

const MAX_BYTES = 4 * 1024 * 1024; // Vercel caps request bodies at 4.5 MB

// Admin only: multipart form with one "file" image -> Cloudinary URL.
export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const file = (await req.formData()).get("file");
  if (!(file instanceof File) || !file.type.startsWith("image/")) {
    return NextResponse.json({ error: "Send one image as 'file'" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "Image is over 4 MB" }, { status: 413 });

  try {
    const dataUri = `data:${file.type};base64,${Buffer.from(await file.arrayBuffer()).toString("base64")}`;
    const res = await cloudinary.uploader.upload(dataUri, { folder: "portfolio" });
    return NextResponse.json({ url: res.secure_url });
  } catch (e) {
    console.error("upload failed", e);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
