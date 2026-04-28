import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

const demoUsers = [
  { email: 'admin@taskflow.com', password: 'admin123', name: 'Admin User', role: 'Administrator' },
  { email: 'user@taskflow.com', password: 'user123', name: 'Demo User', role: 'Member' }
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('taskflow_user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  useEffect(() => {
    if (user) localStorage.setItem('taskflow_user', JSON.stringify(user))
    else localStorage.removeItem('taskflow_user')
  }, [user])

  const login = ({ email, password }) => {
    const matchedUser = demoUsers.find(
      item => item.email.toLowerCase() === email.toLowerCase() && item.password === password
    )

    if (!matchedUser) {
      throw new Error('Invalid email or password')
    }

    const { password: _password, ...safeUser } = matchedUser
    setUser(safeUser)
  }

  const logout = () => setUser(null)

  const value = useMemo(() => ({ user, login, logout, isAuthenticated: Boolean(user) }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
