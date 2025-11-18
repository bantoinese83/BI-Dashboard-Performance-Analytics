import type { NextRequest } from 'next/server'

/**
 * Rate limiting utilities for middleware
 * Optimized with memory management to prevent leaks
 * In production, use Redis or Edge KV store
 */

interface RateLimitRecord {
  count: number
  resetTime: number
}

// In-memory store with size limit to prevent memory leaks
const MAX_STORE_SIZE = 10000
const rateLimitStore = new Map<string, RateLimitRecord>()

export interface RateLimitConfig {
  windowMs: number
  maxRequests: number
}

export const DEFAULT_RATE_LIMIT: RateLimitConfig = {
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 100, // requests per window
}

export const API_RATE_LIMIT: RateLimitConfig = {
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 60, // Lower limit for API routes
}

/**
 * Clean up expired records and enforce size limit
 * More efficient: only iterate when needed
 */
function cleanupRateLimitStore(): void {
  const now = Date.now()
  const expiredKeys: string[] = []

  // Collect expired keys first (more efficient than deleting during iteration)
  for (const [key, record] of rateLimitStore.entries()) {
    if (now > record.resetTime) {
      expiredKeys.push(key)
    }
  }

  // Delete expired keys
  for (const key of expiredKeys) {
    rateLimitStore.delete(key)
  }

  // If still too large, remove oldest entries (LRU-like behavior)
  if (rateLimitStore.size > MAX_STORE_SIZE) {
    const entries = Array.from(rateLimitStore.entries())
    entries.sort((a, b) => a[1].resetTime - b[1].resetTime) // Sort by reset time

    const toRemove = rateLimitStore.size - MAX_STORE_SIZE
    for (let i = 0; i < toRemove; i++) {
      rateLimitStore.delete(entries[i]![0]!)
    }
  }
}

/**
 * Check if request should be rate limited
 * Optimized with early returns and efficient lookups
 */
export function checkRateLimit(
  identifier: string,
  config: RateLimitConfig = DEFAULT_RATE_LIMIT
): { allowed: boolean; remaining: number; resetTime: number } {
  const now = Date.now()
  const record = rateLimitStore.get(identifier)

  // New identifier or expired record
  if (!record || now > record.resetTime) {
    // Cleanup periodically (every 100th request to avoid overhead)
    if (Math.random() < 0.01) {
      cleanupRateLimitStore()
    }

    const newRecord: RateLimitRecord = {
      count: 1,
      resetTime: now + config.windowMs,
    }
    rateLimitStore.set(identifier, newRecord)
    return {
      allowed: true,
      remaining: config.maxRequests - 1,
      resetTime: newRecord.resetTime,
    }
  }

  // Rate limit exceeded
  if (record.count >= config.maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      resetTime: record.resetTime,
    }
  }

  // Increment and allow
  record.count++
  return {
    allowed: true,
    remaining: config.maxRequests - record.count,
    resetTime: record.resetTime,
  }
}

/**
 * Get client identifier from request
 * Optimized string operations
 */
export function getClientIdentifier(req: NextRequest): string {
  // Try IP first (most reliable)
  const ip = req.ip ?? req.headers.get('x-forwarded-for') ?? req.headers.get('x-real-ip')

  if (ip) {
    // Take first IP if multiple (from proxy chain)
    const firstIp = ip.includes(',') ? ip.split(',')[0]!.trim() : ip.trim()
    return firstIp
  }

  // Fallback: hash user agent + accept header (more efficient than concatenation)
  const ua = req.headers.get('user-agent') || 'unknown'
  const accept = req.headers.get('accept') || 'unknown'
  // Simple hash for shorter identifier
  let hash = 0
  const str = `${ua}-${accept}`
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return `fallback-${Math.abs(hash)}`
}

// Periodic cleanup (only in Node.js environment)
if (typeof setInterval !== 'undefined' && typeof process !== 'undefined') {
  setInterval(cleanupRateLimitStore, 5 * 60 * 1000) // Every 5 minutes
}
