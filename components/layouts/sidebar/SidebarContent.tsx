'use client'

import { ScrollArea } from '@/components/ui/scroll-area'
import { TooltipProvider } from '@/components/ui/tooltip'
import { navConfig } from '@/config/menu'
import SidebarLogo from './SidebarLogo'
import NavGroup from './NavGroup'
import UserFooter from './UserFooter'

type Props = {
    collapsed?: boolean
    onClose?: () => void
}

export default function SidebarContent({ collapsed = false, onClose }: Props) {
    return (
        <div className="flex h-full flex-col">

            <SidebarLogo collapsed={collapsed} onClose={onClose} />

            <ScrollArea className="flex-1 px-2 py-3">
                <TooltipProvider delayDuration={0}>
                    <div className="space-y-4">
                        {navConfig.map((group) => (
                            <NavGroup
                                key={group.label}
                                group={group}
                                collapsed={collapsed}
                                onClick={onClose}
                            />
                        ))}
                    </div>
                </TooltipProvider>
            </ScrollArea>

            <div className="shrink-0 border-t p-2">
                <TooltipProvider delayDuration={0}>
                    <UserFooter collapsed={collapsed} />
                </TooltipProvider>
            </div>

        </div>
    )
}