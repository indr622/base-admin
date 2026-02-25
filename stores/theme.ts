import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { ThemeColor } from '@/config/themes'
import { DEFAULT_THEME } from '@/config/themes'

type ThemeState = {
    themeColor: ThemeColor
    setThemeColor: (color: ThemeColor) => void
}

export const useThemeStore = create<ThemeState>()(
    devtools(
        persist(
            (set) => ({
                themeColor: DEFAULT_THEME,
                setThemeColor: (color) => set({ themeColor: color }),
            }),
            {
                name: 'theme-color-storage',
            }
        ),
        { name: 'theme-store' }
    )
)