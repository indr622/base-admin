'use client'

import { cn } from '@/lib/utils'
import { Layers, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Props = {
    collapsed: boolean
    onClose?: () => void
}

export default function SidebarLogo({ collapsed, onClose }: Props) {
    return (
        <div className={cn(
            'flex h-16 shrink-0 items-center border-b px-4',
            collapsed ? 'justify-center' : 'gap-3'
        )}>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Layers className="h-4 w-4" />
            </div>
            {!collapsed && (
                <div className="flex flex-col leading-none">
                    <span className="text-sm font-bold tracking-tight">AppName</span>
                    <span className="text-[10px] text-muted-foreground">Dashboard</span>
                </div>
            )}
            {onClose && (
                <Button variant="ghost" size="icon" className="ml-auto h-7 w-7" onClick={onClose}>
                    <X className="h-4 w-4" />
                </Button>
            )}
        </div>
    )
}