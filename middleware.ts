import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

// First line of defence; admin pages, server actions and the upload route check the session again.
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const signedIn = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);
  if (pathname === "/admin/login") {
    return signedIn ? NextResponse.redirect(new URL("/admin", req.url)) : NextResponse.next();
  }
  if (signedIn) return NextResponse.next();
  if (pathname.startsWith("/api/")) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.redirect(new URL("/admin/login", req.url));
}

export const config = { matcher: ["/admin/:path*", "/api/upload"] };
