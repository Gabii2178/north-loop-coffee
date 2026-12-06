import { NextResponse, type NextRequest } from "next/server";

// Hide /admin from public discovery while keeping it accessible by direct URL.
// (Real protection is ADMIN_KEY on the API + page gate below.)
// Fail closed: if ADMIN_KEY is not configured at all, /admin is always 404.
export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (path === "/admin" || path.startsWith("/admin/")) {
    const expected = process.env.ADMIN_KEY || "";
    const key = req.nextUrl.searchParams.get("key") || req.cookies.get("nlc_admin")?.value || "";
    if (!expected || !key || key !== expected) {
      return new NextResponse("Not Found", { status: 404 });
    }
    const res = NextResponse.next();
    res.cookies.set("nlc_admin", key, { httpOnly: true, sameSite: "lax", path: "/admin", maxAge: 60 * 60 * 8, secure: process.env.NODE_ENV === "production" });
    return res;
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
