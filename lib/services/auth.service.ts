import { supabase } from '@/lib/supabase'
import { UserRole } from '@/lib/db.types'

class AuthService {
  async getCurrentUserRole(): Promise<UserRole> {
    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (!session) {
      return 'analyst'
    }

    const { data: profile } = await supabase
      .from('user_profiles')
      .select('role')
      .eq('id', session.user.id)
      .single()

    return profile?.role || 'analyst'
  }

  async getSession() {
    return supabase.auth.getSession()
  }
}

export const authService = new AuthService()
