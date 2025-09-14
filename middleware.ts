import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Wenn der Pfad genau /admin ist, leite zu /admin/dashboard weiter
  if (pathname === "/admin") {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url))
  }

  // Nur für Admin-Routen, außer der Login-Seite
  if (pathname.startsWith("/admin/") && !pathname.includes("/admin/login")) {
    const authToken = request.cookies.get("admin_auth")?.value

    // Wenn kein Auth-Token vorhanden ist, zur Login-Seite umleiten
    if (authToken !== "authenticated") {
      const loginUrl = new URL("/admin/login", request.url)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
}
