import { createContext, useContext, useEffect, useState } from 'react'
import { apiFetch, getToken, setToken, clearToken } from '../utils/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadUser() {
      if (!getToken()) {
        setLoading(false)
        return
      }
      try {
        const { user } = await apiFetch('/api/auth/me')
        setUser(user)
      } catch {
        clearToken()
      } finally {
        setLoading(false)
      }
    }
    loadUser()
  }, [])

  async function register(name, email, password) {
    const data = await apiFetch('/api/auth/register', {
      method: 'POST',
      body: { name, email, password },
      auth: false,
    })
    setToken(data.token)
    setUser(data.user)
    return data.user
  }

  async function login(email, password, expectedRole = 'customer') {
    const data = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: { email, password },
      auth: false,
    })
    if (data.user.role !== expectedRole) {
      const label = expectedRole === 'admin' ? 'an admin' : expectedRole
      throw new Error(`This account is not registered as ${label}.`)
    }
    setToken(data.token)
    setUser(data.user)
    return data.user
  }

  function logout() {
    clearToken()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
