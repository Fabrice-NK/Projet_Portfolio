import { NextResponse } from "next/server";

// Pages accessibles sans etre connecte.
const PUBLIC_PAGES = ["/login", "/register"];

export function proxy(request) {
  const { pathname } = request.nextUrl;

  // On laisse passer les assets Next et les API.
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname === "/favicon.ico") {
    return NextResponse.next();
  }

  const token = request.cookies.get("auth_token")?.value;
  const isPublic = PUBLIC_PAGES.includes(pathname);

  // Si non connecte, on force la page login.
  if (!token && !isPublic) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Si deja connecte, on evite de revenir sur login/register.
  if (token && isPublic) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Applique le proxy sur toutes les pages sauf les fichiers statiques.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
