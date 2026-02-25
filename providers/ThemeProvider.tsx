'use client'

import * as React from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { useThemeStore } from '@/stores/theme'

function ThemeColorApplier() {
    const { themeColor } = useThemeStore()

    React.useEffect(() => {
        const root = document.documentElement
        root.classList.remove('theme-zinc', 'theme-blue', 'theme-rose')
        root.classList.add(`theme-${themeColor}`)
    }, [themeColor])

    return null
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    return (
        <NextThemesProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange={false}
        >
            <ThemeColorApplier />
            {children}
        </NextThemesProvider>
    )
}