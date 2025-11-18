import { NextRequest, NextResponse } from 'next/server'

export interface RequestAnalytics {
  pathname: string
  method: string
  ip: string
  userAgent: string
  timestamp: string
  country?: string
  referer?: string
}

/**
 * Log request for analytics
 * In production, send to analytics service (Datadog, Logflare, etc.)
 */
export function logRequest(req: NextRequest, response?: NextResponse) {
  const analytics: RequestAnalytics = {
    pathname: req.nextUrl.pathname,
    method: req.method,
    ip: req.ip ?? req.headers.get('x-forwarded-for') ?? 'unknown',
    userAgent: req.headers.get('user-agent') || 'unknown',
    timestamp: new Date().toISOString(),
    country: req.geo?.country,
    referer: req.headers.get('referer') || undefined,
  }

  // Only log important routes to avoid spam
  const shouldLog =
    analytics.pathname.startsWith('/api/') ||
    analytics.pathname.startsWith('/dashboard') ||
    analytics.pathname === '/'

  if (shouldLog) {
    // In production, send to analytics service
    // Example: await sendToAnalytics(analytics)
    console.log(`[Analytics] ${analytics.method} ${analytics.pathname}`, {
      ip: analytics.ip,
      country: analytics.country,
      timestamp: analytics.timestamp,
    })

    // Add analytics headers to response
    if (response) {
      response.headers.set('X-Analytics-Logged', 'true')
    }
  }

  return analytics
}

/**
 * Track performance metrics
 */
export function trackPerformance(req: NextRequest, startTime: number) {
  const duration = Date.now() - startTime
  const pathname = req.nextUrl.pathname

  if (duration > 1000) {
    // Log slow requests
    console.warn(`[Performance] Slow request: ${pathname} took ${duration}ms`)
  }

  return duration
}
