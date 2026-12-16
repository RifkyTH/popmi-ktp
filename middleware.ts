import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getSessionFromCookie } from "@/lib/auth"
import { canAccessInternalRoute } from "@/lib/roles"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protect internal routes (except login and cetak)
  if (
    pathname.startsWith("/internal") &&
    !pathname.startsWith("/internal/login") &&
    !pathname.includes("/cetak")
  ) {
    const sessionCookie = request.cookies.get("silat_session")
    if (!sessionCookie) {
      const loginUrl = new URL("/internal/login", request.url)
      loginUrl.searchParams.set("from", pathname)
      return NextResponse.redirect(loginUrl)
    }

    const user = getSessionFromCookie(sessionCookie.value)
    if (!user) {
      const loginUrl = new URL("/internal/login", request.url)
      return NextResponse.redirect(loginUrl)
    }

    if (!canAccessInternalRoute(user.role, pathname)) {
      const deniedUrl = new URL("/internal/akses-ditolak", request.url)
      deniedUrl.searchParams.set("from", pathname)
      return NextResponse.redirect(deniedUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/internal/:path*"],
}
