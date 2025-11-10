import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token =
    req.cookies.get("token")?.value || req.headers.get("authorization");
  const isProtected =
    req.nextUrl.pathname.startsWith("/books") ||
    req.nextUrl.pathname.startsWith("/profile");
  if (isProtected && !token) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
