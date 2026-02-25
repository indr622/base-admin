'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { ChevronsUpDown, LogOut, Bell, CreditCard, UserCircle } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
    DropdownMenu, DropdownMenuContent, DropdownMenuItem,
    DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useAuthStore } from '@/stores/auth'

type Props = {
    collapsed: boolean
}

export default function UserFooter({ collapsed }: Props) {
    const { user, logout } = useAuthStore()
    const router = useRouter()

    const initials = user?.name
        ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
        : '?'

    const trigger = (
        <button className={cn(
            'flex w-full items-center gap-2.5 rounded-lg p-2 text-left',
            'transition-colors hover:bg-accent group',
            collapsed && 'justify-center'
        )}>
            <Avatar className="h-8 w-8 shrink-0">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback className="text-xs font-semibold bg-primary/10 text-primary">
                    {initials}
                </AvatarFallback>
            </Avatar>
            {!collapsed && (
                <>
                    <div className="flex-1 overflow-hidden">
                        <p className="truncate text-sm font-semibold leading-none text-foreground">
                            {user?.name ?? 'Guest'}
                        </p>
                        <p className="truncate text-xs text-muted-foreground mt-0.5">
                            {user?.email ?? ''}
                        </p>
                    </div>
                    <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground/50 group-hover:text-muted-foreground" />
                </>
            )}
        </button>
    )

    const menu = (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
            <DropdownMenuContent
                side="top"
                align={collapsed ? 'center' : 'end'}
                sideOffset={8}
                className="w-56"
            >
                <DropdownMenuLabel>
                    <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium">{user?.name}</span>
                        <span className="text-xs font-normal text-muted-foreground">{user?.email}</span>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href="/profile" className="cursor-pointer">
                        <UserCircle className="mr-2 h-4 w-4" /> Account
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/billing" className="cursor-pointer">
                        <CreditCard className="mr-2 h-4 w-4" /> Billing
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/notifications" className="cursor-pointer">
                        <Bell className="mr-2 h-4 w-4" /> Notifications
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    className="text-destructive focus:text-destructive cursor-pointer"
                    onClick={() => { logout(); router.push('/login') }}
                >
                    <LogOut className="mr-2 h-4 w-4" /> Sign out
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )

    if (collapsed) {
        return (
            <Tooltip>
                <TooltipTrigger asChild><div>{menu}</div></TooltipTrigger>
                <TooltipContent side="right">{user?.name ?? 'Account'}</TooltipContent>
            </Tooltip>
        )
    }

    return menu
}