'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import type { NavItem as NavItemType, NavItemColor } from '@/config/menu'

type Props = {
    item: NavItemType
    collapsed: boolean
    onClick?: () => void
}

// ── Color maps ────────────────────────────────────────────────────────────────

const inactiveIconColor: Record<NavItemColor, string> = {
    blue: 'text-blue-500',
    violet: 'text-violet-500',
    green: 'text-emerald-500',
    amber: 'text-amber-500',
    rose: 'text-rose-500',
    cyan: 'text-cyan-500',
    orange: 'text-orange-500',
    pink: 'text-pink-500',
}

const activeIconBg: Record<NavItemColor, string> = {
    blue: 'bg-blue-500/15',
    violet: 'bg-violet-500/15',
    green: 'bg-emerald-500/15',
    amber: 'bg-amber-500/15',
    rose: 'bg-rose-500/15',
    cyan: 'bg-cyan-500/15',
    orange: 'bg-orange-500/15',
    pink: 'bg-pink-500/15',
}

const activeBorderColor: Record<NavItemColor, string> = {
    blue: 'before:bg-blue-500',
    violet: 'before:bg-violet-500',
    green: 'before:bg-emerald-500',
    amber: 'before:bg-amber-500',
    rose: 'before:bg-rose-500',
    cyan: 'before:bg-cyan-500',
    orange: 'before:bg-orange-500',
    pink: 'before:bg-pink-500',
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function NavItem({ item, collapsed, onClick }: Props) {
    const pathname = usePathname()
    const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
    const Icon = item.icon
    const color = item.color

    const iconEl = (
        <span className={cn(
            'flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-colors',
            isActive && color && activeIconBg[color],
        )}>
            <Icon className={cn(
                'h-3.5 w-3.5 shrink-0 transition-colors',
                !isActive && color && inactiveIconColor[color],
                !isActive && !color && 'text-muted-foreground',
                isActive && color && inactiveIconColor[color],
                isActive && !color && 'text-primary-foreground',
            )} />
        </span>
    )

    const link = (
        <Link
            href={item.disabled ? '#' : item.href}
            onClick={item.disabled ? undefined : onClick}
            aria-disabled={item.disabled}
            className={cn(
                'group relative flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium',
                'transition-all duration-150 ease-in-out',
                item.disabled && 'pointer-events-none opacity-50',
                collapsed && 'justify-center',
                !isActive && 'text-muted-foreground hover:text-foreground hover:bg-accent/60',
                isActive && [
                    'text-foreground bg-accent/70',
                    color && [
                        'before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2',
                        'before:h-4 before:w-0.5 before:rounded-full',
                        activeBorderColor[color],
                    ],
                ],
            )}
        >
            {iconEl}

            {!collapsed && (
                <>
                    <span className="flex-1 truncate leading-none">{item.label}</span>
                    {item.badge !== undefined && (
                        <Badge
                            variant={isActive ? 'secondary' : 'outline'}
                            className="ml-auto h-4 px-1.5 text-[10px]"
                        >
                            {item.badge}
                        </Badge>
                    )}
                </>
            )}
        </Link>
    )

    if (!collapsed) return link

    return (
        <Tooltip>
            <TooltipTrigger asChild>{link}</TooltipTrigger>
            <TooltipContent side="right" className="font-medium">
                {item.label}
                {item.badge !== undefined && (
                    <span className="ml-1.5 rounded bg-primary/20 px-1 text-[10px]">{item.badge}</span>
                )}
            </TooltipContent>
        </Tooltip>
    )
}