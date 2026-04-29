import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Protect dashboard and admin routes
  if (path.startsWith("/dashboard") || path.startsWith("/admin")) {
    const token = request.cookies.get("next-auth.session-token")?.value ||
                  request.cookies.get("__Secure-next-auth.session-token")?.value ||
                  request.cookies.get("demo-access")?.value; // Allow demo access

    if (!token) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.search = `callbackUrl=${encodeURIComponent(path)}`;
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization routes)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};