import { NextResponse } from "next/server";

// Ancienne implementation de protection de routes.
// Le projet actif utilise proxy.js sous Next 16, mais ce fichier reste documente pour reference.
const PUBLIC_PAGES = ["/login", "/register"];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname === "/favicon.ico") {
    return NextResponse.next();
  }

  const token = request.cookies.get("auth_token")?.value;
  const isPublic = PUBLIC_PAGES.includes(pathname);

  if (!token && !isPublic) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (token && isPublic) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
