import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

// ── Types ─────────────────────────────────────────────────────────────────────

export type User = {
    id: string
    name: string
    email: string
    avatar?: string
    role: 'admin' | 'manager' | 'user'
}

type AuthState = {
    user: User | null
    token: string | null

    // Actions
    login: (user: User, token: string) => void
    logout: () => void
    setUser: (user: User) => void
    isAuthenticated: () => boolean
}

// ── Store ─────────────────────────────────────────────────────────────────────

export const useAuthStore = create<AuthState>()(
    devtools(
        persist(
            (set, get) => ({
                user: null,
                token: null,

                login: (user, token) => set({ user, token }),

                logout: () => set({ user: null, token: null }),

                setUser: (user) => set({ user }),

                isAuthenticated: () => !!get().token && !!get().user,
            }),
            {
                name: 'auth-storage',
                partialize: (s) => ({
                    user: s.user,
                    token: s.token,
                }),
            }
        ),
        { name: 'auth-store' }
    )
)