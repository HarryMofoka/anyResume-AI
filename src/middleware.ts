import { NextRequest, NextResponse } from 'next/server';

// Public paths that don't require authentication
const PUBLIC_PATHS = [
  '/',        // Landing page
  '/login',   // Login page
  '/share',   // Public share links
];

function isPublicPath(pathname: string): boolean {
  return PUBLIC_PATHS.some((p) =>
    p === '/' ? pathname === '/' : pathname.startsWith(p)
  );
}

export default async function middleware(request: NextRequest) {
  // Only check auth when OAuth is enabled
  const authEnabled = process.env.AUTH_ENABLED === 'true';
  if (!authEnabled) return NextResponse.next();

  const { pathname } = request.nextUrl;
  
  // Skip auth check for public paths and API routes
  if (pathname.startsWith('/api/')) return NextResponse.next();
  if (isPublicPath(pathname)) return NextResponse.next();

  // Check for NextAuth session token
  const token =
    request.cookies.get("authjs.session-token")?.value ||
    request.cookies.get("__Secure-authjs.session-token")?.value;

  if (!token) {
    const loginUrl = new URL(`/login`, request.url);
    loginUrl.searchParams.set('callbackUrl', request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

/**
 * config component/function.
 * Handles core logic or rendering for this module.
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
