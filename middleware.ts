
// This is a conceptual middleware for the Next.js App Router
// In a real environment, this interacts with Supabase or NextAuth sessions.

import { NextResponse } from 'https://esm.sh/next/server';
import type { NextRequest } from 'https://esm.sh/next/server';

export function middleware(request: NextRequest) {
  // 1. Get session/role from cookies or headers
  // For demo, we'll use a placeholder logic
  const authCookie = request.cookies.get('growesia-auth');
  const role = request.cookies.get('growesia-role')?.value; // 'msme' or 'student'
  
  const { pathname } = request.nextUrl;

  // 2. Protect Dashboard Routes
  if (pathname.startsWith('/dashboard')) {
    // If not authenticated, redirect to login
    if (!authCookie) {
      return NextResponse.redirect(new URL('/login', request.url));
    }

    // 3. RBAC: Role-Based Guard
    // Redirect students trying to access MSME tools
    if (role === 'student' && (pathname === '/dashboard' || pathname.startsWith('/dashboard/settings'))) {
      if (!pathname.startsWith('/dashboard/consultant')) {
        return NextResponse.redirect(new URL('/dashboard/consultant', request.url));
      }
    }

    // Redirect MSMEs trying to access Consultant tools
    if (role === 'msme' && pathname.startsWith('/dashboard/consultant')) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/dashboard/:path*', '/login', '/register'],
};
