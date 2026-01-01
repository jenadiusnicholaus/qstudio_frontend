import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Auth routes that require no authentication
const authRoutes = ['/auth/login', '/auth/register']

// Protected routes that require authentication
const protectedRoutes = [
  '/dashboard',
  '/voice-studio', 
  '/analytics', 
  '/projects', 
  '/settings',
  '/library',
  '/music',
  '/team'
]

export function middleware(request: NextRequest) {
  // Temporarily disable middleware to test navigation
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}