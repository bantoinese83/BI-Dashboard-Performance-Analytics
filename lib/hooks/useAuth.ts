import { useEffect, useState } from 'react'
import { authService } from '@/lib/services/auth.service'
import { UserRole } from '@/lib/db.types'

export function useAuth() {
  const [userRole, setUserRole] = useState<UserRole>('analyst')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadUserRole() {
      try {
        const role = await authService.getCurrentUserRole()
        setUserRole(role)
      } catch (error) {
        console.error('Failed to load user role:', error)
      } finally {
        setLoading(false)
      }
    }

    loadUserRole()
  }, [])

  return { userRole, loading }
}
