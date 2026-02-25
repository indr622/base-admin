'use client'

import { usePathname } from 'next/navigation'
import { useMemo } from 'react'

export type BreadcrumbItem = {
    label: string
    href: string
    isLast: boolean
}

const labelMap: Record<string, string> = {
    dashboard: 'Dashboard',
    users: 'Users',
    orders: 'Orders',
    reports: 'Reports',
    settings: 'Settings',
    profile: 'Profile',
    create: 'Create',
    edit: 'Edit',
    detail: 'Detail',
}

export function useBreadcrumb(): BreadcrumbItem[] {
    const pathname = usePathname()

    return useMemo(() => {
        const segments = pathname.split('/').filter(Boolean)

        return segments.map((segment, index) => {
            const href = '/' + segments.slice(0, index + 1).join('/')
            const label = labelMap[segment] ?? segment.charAt(0).toUpperCase() + segment.slice(1)
            return { label, href, isLast: index === segments.length - 1 }
        })
    }, [pathname])
}