import {
    LayoutDashboard, Users, Package, FileBarChart,
    Settings, type LucideIcon,
} from 'lucide-react'

export type NavItemColor =
    | 'blue'
    | 'violet'
    | 'green'
    | 'amber'
    | 'rose'
    | 'cyan'
    | 'orange'
    | 'pink'

export type NavItem = {
    label: string
    href: string
    icon: LucideIcon
    color?: NavItemColor
    badge?: number | string
    disabled?: boolean
}

export type NavGroup = {
    label: string
    items: NavItem[]
}

export const navConfig: NavGroup[] = [
    {
        label: 'Main',
        items: [
            { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, color: 'blue' },
            { label: 'Orders', href: '/orders', icon: Package, color: 'amber' },
            { label: 'Users', href: '/users', icon: Users, color: 'violet' },
        ],
    },
    {
        label: 'Analytics',
        items: [
            { label: 'Reports', href: '/reports', icon: FileBarChart, color: 'green' },
        ],
    },
    {
        label: 'System',
        items: [
            { label: 'Settings', href: '/settings', icon: Settings, color: 'cyan' },
        ],
    },
]