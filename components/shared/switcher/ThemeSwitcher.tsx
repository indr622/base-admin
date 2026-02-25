'use client'

import { useTheme } from 'next-themes'
import { useThemeStore } from '@/stores/theme'
import { themes } from '@/config/themes'
import { cn } from '@/lib/utils'
import { Sun, Moon, Monitor } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    Popover, PopoverContent, PopoverTrigger,
} from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'

const modes = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
]

export default function ThemeSwitcher() {
    const { theme, setTheme } = useTheme()
    const { themeColor, setThemeColor } = useThemeStore()

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                    {/* Color dot preview */}
                    <span
                        className="h-4 w-4 rounded-full border-2 border-border"
                        style={{ backgroundColor: themes.find(t => t.name === themeColor)?.preview.primary }}
                    />
                </Button>
            </PopoverTrigger>

            <PopoverContent align="end" className="w-64 p-3 space-y-3">

                {/* Mode toggle */}
                <div>
                    <p className="mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Mode</p>
                    <div className="grid grid-cols-3 gap-1">
                        {modes.map(({ value, label, icon: Icon }) => (
                            <button
                                key={value}
                                onClick={() => setTheme(value)}
                                className={cn(
                                    'flex flex-col items-center gap-1 rounded-lg p-2 text-xs font-medium transition-colors',
                                    'hover:bg-accent',
                                    theme === value
                                        ? 'bg-primary text-primary-foreground hover:bg-primary'
                                        : 'text-muted-foreground'
                                )}
                            >
                                <Icon className="h-3.5 w-3.5" />
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                <Separator />

                {/* Color theme */}
                <div>
                    <p className="mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Color</p>
                    <div className="space-y-1">
                        {themes.map((t) => (
                            <button
                                key={t.name}
                                onClick={() => setThemeColor(t.name)}
                                className={cn(
                                    'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors',
                                    'hover:bg-accent',
                                    themeColor === t.name && 'bg-accent'
                                )}
                            >
                                {/* Color swatch */}
                                <span
                                    className="h-5 w-5 shrink-0 rounded-full border-2 border-border shadow-sm"
                                    style={{ backgroundColor: t.preview.primary }}
                                />
                                <div className="flex-1 text-left">
                                    <p className="text-sm font-medium leading-none">{t.label}</p>
                                    <p className="text-[10px] text-muted-foreground mt-0.5">{t.description}</p>
                                </div>
                                {/* Active check */}
                                {themeColor === t.name && (
                                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

            </PopoverContent>
        </Popover>
    )
}