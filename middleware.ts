import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { checkRateLimit, getClientIdentifier, API_RATE_LIMIT } from '@/lib/middleware/rate-limit'
import { logRequest } from '@/lib/middleware/analytics'
import { getFeatureFlags, getABTestGroup } from '@/lib/middleware/feature-flags'

export function middleware(req: NextRequest) {
  const startTime = Date.now()
  const { pathname } = req.nextUrl
  const clientId = getClientIdentifier(req)

  // 1. Rate Limiting for API routes
  if (pathname.startsWith('/api/')) {
    const rateLimit = checkRateLimit(clientId, API_RATE_LIMIT)
    if (!rateLimit.allowed) {
      return new NextResponse('Too Many Requests', {
        status: 429,
        headers: {
          'Retry-After': '60',
          'X-RateLimit-Limit': String(API_RATE_LIMIT.maxRequests),
          'X-RateLimit-Remaining': String(rateLimit.remaining),
          'X-RateLimit-Reset': new Date(rateLimit.resetTime).toISOString(),
        },
      })
    }
  }

  // 2. Authentication & Route Protection
  const token = req.cookies.get('sb-access-token')?.value
  const isAuthenticated = !!token

  // Protect dashboard routes
  if (pathname.startsWith('/dashboard') || pathname === '/') {
    if (!isAuthenticated) {
      const loginUrl = new URL('/login', req.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  // Redirect authenticated users away from login
  if (pathname === '/login' && isAuthenticated) {
    const redirect = req.nextUrl.searchParams.get('redirect') || '/'
    return NextResponse.redirect(new URL(redirect, req.url))
  }

  // 3. Request Analytics & Logging
  const response = NextResponse.next()
  logRequest(req, response)

  // 4. Feature Flags
  const featureFlags = getFeatureFlags()

  // Redirect to coming soon if feature is disabled
  if (pathname.startsWith('/new-dashboard') && !featureFlags.newDashboard) {
    return NextResponse.redirect(new URL('/coming-soon', req.url))
  }

  // A/B Testing (if enabled)
  if (featureFlags.abTesting && pathname.startsWith('/dashboard')) {
    const abGroup = getABTestGroup(clientId, 'dashboard-layout')
    response.cookies.set('ab-group', abGroup, {
      maxAge: 60 * 60 * 24 * 30, // 30 days
      sameSite: 'lax',
    })
    response.headers.set('X-AB-Group', abGroup)
  }

  // Add feature flags to headers for client-side use
  response.headers.set('X-Feature-New-Dashboard', String(featureFlags.newDashboard))
  response.headers.set('X-Feature-Advanced-Analytics', String(featureFlags.advancedAnalytics))

  // 5. Security Headers
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-XSS-Protection', '1; mode=block')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')

  // 6. Geo-based personalization (optional - can be enabled)
  if (featureFlags.geoPersonalization) {
    const country = req.geo?.country || 'US'
    response.headers.set('X-User-Country', country)

    // Example: Redirect to localized version
    // if (country === 'FR' && !pathname.startsWith('/fr')) {
    //   const url = req.nextUrl.clone()
    //   url.pathname = `/fr${pathname}`
    //   return NextResponse.rewrite(url)
    // }
  }

  // 7. Performance tracking
  const duration = Date.now() - startTime
  if (duration > 100) {
    // Log slow middleware execution
    response.headers.set('X-Middleware-Duration', String(duration))
  }

  return response
}

// Configure which routes middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (public folder)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
