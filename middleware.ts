// middleware.ts - Protect routes and check user roles
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  // Get session
  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Protect dashboard routes - require authentication
  if (req.nextUrl.pathname.startsWith('/dashboard')) {
    if (!session) {
      // Not logged in, redirect to login
      return NextResponse.redirect(new URL('/login', req.url))
    }
  }

  // Protect user routes - require authentication
  if (req.nextUrl.pathname.startsWith('/user')) {
    if (!session) {
      // Not logged in, redirect to login
      return NextResponse.redirect(new URL('/login', req.url))
    }
  }

  // Protect admin routes - require authentication AND admin role
  if (req.nextUrl.pathname.startsWith('/admin')) {
    if (!session) {
      // Not logged in, redirect to login
      return NextResponse.redirect(new URL('/login', req.url))
    }

    // Check role from user metadata (set during login)
    const userRole = session.user.user_metadata?.role

    if (userRole !== 'Admin') {
      // Not an admin, redirect to user dashboard
      return NextResponse.redirect(new URL('/user', req.url))
    }
  }

  return res
}

// Configure which routes to protect
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/user/:path*',
  ],
}