'use client'

import { cn } from '@/lib/utils'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { useUIStore } from '@/stores/uiStore'
import SidebarContent from './SidebarContent'

export function DesktopSidebar() {
    const { sidebarCollapsed } = useUIStore()

    return (
        <aside className={cn(
            'relative hidden flex-col border-r bg-card lg:flex',
            'transition-all duration-300 ease-in-out',
            sidebarCollapsed ? 'w-[60px]' : 'w-[220px]'
        )}>
            <SidebarContent collapsed={sidebarCollapsed} />
        </aside>
    )
}

export function MobileSidebar() {
    const { mobileSidebarOpen, setMobileSidebarOpen } = useUIStore()

    return (
        <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
            <SheetContent side="left" className="w-[220px] p-0">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <SidebarContent onClose={() => setMobileSidebarOpen(false)} />
            </SheetContent>
        </Sheet>
    )
}