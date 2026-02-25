export type ThemeColor = 'zinc' | 'blue' | 'rose'

export type Theme = {
    name: ThemeColor
    label: string
    description: string
    preview: {
        primary: string
        secondary: string
    }
}

export const themes: Theme[] = [
    {
        name: 'zinc',
        label: 'Default',
        description: 'Clean & neutral',
        preview: { primary: '#18181b', secondary: '#71717a' },
    },
    {
        name: 'blue',
        label: 'Ocean',
        description: 'Calm & professional',
        preview: { primary: '#2563eb', secondary: '#93c5fd' },
    },
    {
        name: 'rose',
        label: 'Rose',
        description: 'Warm & modern',
        preview: { primary: '#e11d48', secondary: '#fda4af' },
    },
]

export const DEFAULT_THEME: ThemeColor = 'zinc'