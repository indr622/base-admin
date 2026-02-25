// lib/api.ts

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api'

type FetchOptions = RequestInit & {
    token?: string
}

// Base fetcher
async function fetcher<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
    const { token, ...rest } = options

    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...rest.headers,
    }

    const res = await fetch(`${BASE_URL}${endpoint}`, {
        ...rest,
        headers,
    })

    if (!res.ok) {
        const error = await res.json().catch(() => ({ message: res.statusText }))
        throw new Error(error.message ?? 'Something went wrong')
    }

    // 204 No Content
    if (res.status === 204) return undefined as T

    return res.json()
}

// ── Server-side helpers (Server Components / Route Handlers) ──────────────────

/**
 * Untuk dipakai di Server Component.
 * Token diambil dari cookies() Next.js.
 *
 * @example
 * const users = await serverApi.get<User[]>('/users')
 */
export const serverApi = {
    get: <T>(endpoint: string, options?: RequestInit) =>
        fetcher<T>(endpoint, {
            method: 'GET',
            cache: 'no-store',
            ...options,
            token: getServerToken(),
        }),

    post: <T>(endpoint: string, body: unknown, options?: RequestInit) =>
        fetcher<T>(endpoint, {
            method: 'POST',
            body: JSON.stringify(body),
            cache: 'no-store',
            ...options,
            token: getServerToken(),
        }),

    put: <T>(endpoint: string, body: unknown, options?: RequestInit) =>
        fetcher<T>(endpoint, {
            method: 'PUT',
            body: JSON.stringify(body),
            cache: 'no-store',
            ...options,
            token: getServerToken(),
        }),

    patch: <T>(endpoint: string, body: unknown, options?: RequestInit) =>
        fetcher<T>(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(body),
            cache: 'no-store',
            ...options,
            token: getServerToken(),
        }),

    delete: <T>(endpoint: string, options?: RequestInit) =>
        fetcher<T>(endpoint, {
            method: 'DELETE',
            cache: 'no-store',
            ...options,
            token: getServerToken(),
        }),
}

/**
 * Ambil token dari cookies di server side.
 * Ganti sesuai nama cookie yang dipakai.
 */
function getServerToken(): string | undefined {
    try {
        // Dinamis import karena cookies() hanya tersedia di server
        const { cookies } = require('next/headers')
        return cookies().get('token')?.value
    } catch {
        return undefined
    }
}

// ── Client-side helpers (Client Components / TanStack Query) ──────────────────

/**
 * Untuk dipakai di Client Component.
 * Token diambil dari Zustand authStore.
 *
 * @example
 * const users = await clientApi.get<User[]>('/users')
 */
export const clientApi = {
    get: <T>(endpoint: string, options?: RequestInit) =>
        fetcher<T>(endpoint, {
            method: 'GET',
            ...options,
            token: getClientToken(),
        }),

    post: <T>(endpoint: string, body: unknown, options?: RequestInit) =>
        fetcher<T>(endpoint, {
            method: 'POST',
            body: JSON.stringify(body),
            ...options,
            token: getClientToken(),
        }),

    put: <T>(endpoint: string, body: unknown, options?: RequestInit) =>
        fetcher<T>(endpoint, {
            method: 'PUT',
            body: JSON.stringify(body),
            ...options,
            token: getClientToken(),
        }),

    patch: <T>(endpoint: string, body: unknown, options?: RequestInit) =>
        fetcher<T>(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(body),
            ...options,
            token: getClientToken(),
        }),

    delete: <T>(endpoint: string, options?: RequestInit) =>
        fetcher<T>(endpoint, {
            method: 'DELETE',
            ...options,
            token: getClientToken(),
        }),
}

function getClientToken(): string | undefined {
    try {
        // Lazy import agar tidak error di server
        const { useAuthStore } = require('@/store/authStore')
        return useAuthStore.getState().token
    } catch {
        return undefined
    }
}