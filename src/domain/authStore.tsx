import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { makeId, normalizeEmail, sha256Hex, type AuthUser, type StoredUser } from './auth'

const USERS_KEY = 'cellRegister.auth.users.v1'
const SESSION_KEY = 'cellRegister.auth.session.v1'

interface AuthState {
  currentUser: AuthUser | null
}

type Action = { type: 'setUser'; user: AuthUser | null } | { type: 'logout' }

function reducer(state: AuthState, action: Action): AuthState {
  switch (action.type) {
    case 'setUser':
      return { currentUser: action.user }
    case 'logout':
      return { currentUser: null }
    default:
      return state
  }
}

function loadUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as StoredUser[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function loadSession(): AuthUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as AuthUser
    if (!parsed?.id || !parsed?.email) return null
    return parsed
  } catch {
    return null
  }
}

function saveSession(user: AuthUser | null) {
  if (!user) localStorage.removeItem(SESSION_KEY)
  else localStorage.setItem(SESSION_KEY, JSON.stringify(user))
}

interface AuthStore {
  state: AuthState
  signup: (args: { fullName: string; email: string; password: string }) => Promise<{ ok: true } | { ok: false; message: string }>
  login: (args: { email: string; password: string }) => Promise<{ ok: true } | { ok: false; message: string }>
  logout: () => void
}

const Ctx = createContext<AuthStore | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { currentUser: null }, () => ({
    currentUser: loadSession(),
  }))

  useEffect(() => {
    saveSession(state.currentUser)
  }, [state.currentUser])

  const store = useMemo<AuthStore>(
    () => ({
      state,
      signup: async ({ fullName, email, password }) => {
        const nEmail = normalizeEmail(email)
        if (!fullName.trim()) return { ok: false, message: 'Full name is required.' }
        if (!nEmail) return { ok: false, message: 'Email is required.' }
        if (password.length < 6) return { ok: false, message: 'Password must be at least 6 characters.' }

        const users = loadUsers()
        if (users.some((u) => normalizeEmail(u.email) === nEmail)) {
          return { ok: false, message: 'An account with this email already exists.' }
        }

        const user: StoredUser = {
          id: makeId(),
          fullName: fullName.trim(),
          email: nEmail,
          passwordHash: await sha256Hex(password),
        }
        users.push(user)
        saveUsers(users)

        dispatch({ type: 'setUser', user: { id: user.id, fullName: user.fullName, email: user.email } })
        return { ok: true }
      },
      login: async ({ email, password }) => {
        const nEmail = normalizeEmail(email)
        if (!nEmail) return { ok: false, message: 'Email is required.' }
        if (!password) return { ok: false, message: 'Password is required.' }

        const users = loadUsers()
        const user = users.find((u) => normalizeEmail(u.email) === nEmail)
        if (!user) return { ok: false, message: 'Invalid email or password.' }

        const hash = await sha256Hex(password)
        if (hash !== user.passwordHash) return { ok: false, message: 'Invalid email or password.' }

        dispatch({ type: 'setUser', user: { id: user.id, fullName: user.fullName, email: user.email } })
        return { ok: true }
      },
      logout: () => dispatch({ type: 'logout' }),
    }),
    [state],
  )

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

export function useAuth(): AuthStore {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

