import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

type Notification = {
    id: string
    type: 'success' | 'error' | 'warning' | 'info'
    message: string
}

type Modal = {
    id: string
    data?: unknown
}

type UIState = {
    // Sidebar
    sidebarCollapsed: boolean
    mobileSidebarOpen: boolean
    toggleSidebar: () => void
    setSidebarCollapsed: (val: boolean) => void
    setMobileSidebarOpen: (val: boolean) => void

    // Modal
    modals: Modal[]
    openModal: (id: string, data?: unknown) => void
    closeModal: (id: string) => void
    isModalOpen: (id: string) => boolean
    getModalData: (id: string) => unknown

    // Notifications
    notifications: Notification[]
    addNotification: (n: Omit<Notification, 'id'>) => void
    removeNotification: (id: string) => void
}

export const useUIStore = create<UIState>()(
    devtools(
        persist(
            (set, get) => ({
                // ── Sidebar ──────────────────────────────────────────────────────────
                sidebarCollapsed: false,
                mobileSidebarOpen: false,
                toggleSidebar: () =>
                    set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
                setSidebarCollapsed: (val) => set({ sidebarCollapsed: val }),
                setMobileSidebarOpen: (val) => set({ mobileSidebarOpen: val }),

                // ── Modal ─────────────────────────────────────────────────────────────
                modals: [],
                openModal: (id, data) =>
                    set((s) => ({
                        modals: [...s.modals.filter((m) => m.id !== id), { id, data }],
                    })),
                closeModal: (id) =>
                    set((s) => ({ modals: s.modals.filter((m) => m.id !== id) })),
                isModalOpen: (id) => get().modals.some((m) => m.id === id),
                getModalData: (id) => get().modals.find((m) => m.id === id)?.data,

                // ── Notifications ──────────────────────────────────────────────────────
                notifications: [],
                addNotification: (n) =>
                    set((s) => ({
                        notifications: [...s.notifications, { ...n, id: crypto.randomUUID() }],
                    })),
                removeNotification: (id) =>
                    set((s) => ({
                        notifications: s.notifications.filter((n) => n.id !== id),
                    })),
            }),
            {
                name: 'ui-storage',
                partialize: (s) => ({ sidebarCollapsed: s.sidebarCollapsed }), // hanya persist collapsed state
            }
        ),
        { name: 'ui-store' }
    )
)