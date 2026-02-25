'use client'

import { Separator } from '@/components/ui/separator'
import type { NavGroup as NavGroupType } from '@/config/menu'
import NavItem from './NavItem'

type Props = {
    group: NavGroupType
    collapsed: boolean
    onClick?: () => void
}

export default function NavGroup({ group, collapsed, onClick }: Props) {
    return (
        <div>
            {!collapsed && (
                <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {group.label}
                </p>
            )}
            {collapsed && <Separator className="my-1 mx-2" />}
            <div className="space-y-0.5">
                {group.items.map((item: any) => (
                    <NavItem
                        key={item.href}
                        item={item}
                        collapsed={collapsed}
                        onClick={onClick}
                    />
                ))}
            </div>
        </div>
    )
}