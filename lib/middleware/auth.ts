import { NextRequest } from 'next/server'
import { createServerClient } from '@/lib/supabase'

/**
 * Middleware helper to check authentication
 * Returns user session if authenticated, null otherwise
 */
export async function getAuthSession(req: NextRequest) {
  const token = req.cookies.get('sb-access-token')?.value

  if (!token) {
    return null
  }

  try {
    const supabase = createServerClient()
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(token)

    if (error || !user) {
      return null
    }

    // Get user profile with role
    const { data: profile } = await supabase
      .from('user_profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    return {
      user,
      role: profile?.role || 'analyst',
    }
  } catch {
    return null
  }
}

/**
 * Check if user has required role
 */
export function hasRole(
  session: { role: string } | null,
  requiredRole: 'admin' | 'analyst'
): boolean {
  if (!session) return false
  if (requiredRole === 'admin') {
    return session.role === 'admin'
  }
  return true // Analysts can access analyst routes
}
