import { createContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import { authService } from '../services/auth'
import type { User } from '../types'

interface AuthContextType {
  user: User | null
  loading: boolean
  isAuthenticated: boolean
  hasRole: (roles: User['role'][]) => boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: { username: string; email: string; password: string; password_confirm: string }) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType>(null!)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = useCallback(async () => {
    const token = localStorage.getItem('access_token')
    if (!token) {
      setLoading(false)
      return
    }
    try {
      const profile = await authService.getProfile()
      setUser({
        id: profile.user.id,
        email: profile.user.email,
        name: profile.user.username,
        role: profile.user.role,
        avatar: profile.avatar,
        total_xp: profile.total_xp || 0,
        level: profile.level || 1,
        streak_days: profile.streak_days || 0,
      })
    } catch {
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchProfile() }, [fetchProfile])

  const hasRole = useCallback((roles: User['role'][]) => {
    if (!user) return false
    return roles.includes(user.role)
  }, [user])

  const login = useCallback(async (email: string, password: string) => {
    await authService.login({ email, password })
    await fetchProfile()
  }, [fetchProfile])

  const register = useCallback(async (data: { username: string; email: string; password: string; password_confirm: string }) => {
    await authService.register(data)
  }, [])

  const logout = useCallback(() => {
    authService.logout()
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated: !!user, hasRole, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
