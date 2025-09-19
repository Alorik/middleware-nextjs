// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  // ✅ NextAuth stores session token in cookies
  const token =
    req.cookies.get("next-auth.session-token") || // for normal env
    req.cookies.get("__Secure-next-auth.session-token"); // for production/secure env

  // 🚫 if no token and user tries to access /dashboard, redirect
  if (!token && req.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/api/auth/signin", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"], // protect dashboard routes
};
