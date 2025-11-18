/**
 * Feature flag utilities for middleware
 * Can be extended to use database or external service
 */

export interface FeatureFlags {
  newDashboard: boolean
  advancedAnalytics: boolean
  geoPersonalization: boolean
  abTesting: boolean
}

/**
 * Get feature flags from environment or default config
 */
export function getFeatureFlags(): FeatureFlags {
  return {
    newDashboard: process.env.FEATURE_NEW_DASHBOARD === 'true',
    advancedAnalytics: process.env.FEATURE_ADVANCED_ANALYTICS === 'true',
    geoPersonalization: process.env.ENABLE_GEO_PERSONALIZATION === 'true',
    abTesting: process.env.ENABLE_AB_TESTING === 'true',
  }
}

/**
 * Check if feature is enabled
 */
export function isFeatureEnabled(feature: keyof FeatureFlags): boolean {
  const flags = getFeatureFlags()
  return flags[feature]
}

/**
 * Get A/B test group for user
 * Uses consistent hashing based on user identifier
 */
export function getABTestGroup(identifier: string, testName: string): 'A' | 'B' {
  // Simple hash function for consistent assignment
  let hash = 0
  const input = `${testName}-${identifier}`
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32-bit integer
  }
  return Math.abs(hash) % 2 === 0 ? 'A' : 'B'
}

/**
 * Progressive rollout - enable feature for X% of users
 */
export function shouldEnableFeature(identifier: string, percentage: number): boolean {
  // Hash user identifier to get consistent result
  let hash = 0
  for (let i = 0; i < identifier.length; i++) {
    const char = identifier.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash
  }
  return Math.abs(hash) % 100 < percentage
}
