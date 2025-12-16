import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('accessToken')?.value;
  const { pathname } = request.nextUrl;

  // Protect /home route
  if (pathname.startsWith('/home') && !token) {
    return NextResponse.redirect(new URL('/auth', request.url));
  }

  // Redirect to home if authenticated and trying to access auth pages
  if (pathname.startsWith('/auth') && token) {
    return NextResponse.redirect(new URL('/home', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/home/:path*', '/auth/:path*'],
};
