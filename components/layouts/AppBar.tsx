'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useTheme } from 'next-themes'
import { useAuthStore } from '@/stores/auth'
import { useUIStore } from '@/stores/uiStore'
import { useBreadcrumb } from '@/hooks/useBreadcrumb'
import { cn } from '@/lib/utils'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
    DropdownMenu, DropdownMenuContent, DropdownMenuItem,
    DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
    Popover, PopoverContent, PopoverTrigger,
} from '@/components/ui/popover'
import {
    Bell, Search, Sun, Moon, Menu, LogOut,
    User, Settings, ChevronRight, X, CheckCheck,
    PanelLeftClose, PanelLeftOpen,
} from 'lucide-react'
import ThemeSwitcher from '../shared/switcher/ThemeSwitcher'

// ── Mock notifications ────────────────────────────────────────────────────────

const mockNotifications = [
    { id: '1', title: 'New order received', desc: 'Order #1024 from PT Maju Jaya', time: '2m ago', read: false },
    { id: '2', title: 'User registered', desc: 'John Doe just signed up', time: '1h ago', read: false },
    { id: '3', title: 'Report generated', desc: 'Monthly report is ready', time: '3h ago', read: true },
    { id: '4', title: 'System update', desc: 'Scheduled maintenance tonight', time: '1d ago', read: true },
]



// ── Notification bell ─────────────────────────────────────────────────────────

function NotificationBell() {
    const [notifications, setNotifications] = useState(mockNotifications)
    const unread = notifications.filter((n) => !n.read).length

    const markAllRead = () =>
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative h-8 w-8 text-muted-foreground hover:text-foreground">
                    <Bell className="h-4 w-4" />
                    {unread > 0 && (
                        <Badge className="absolute -right-0.5 -top-0.5 h-4 w-4 justify-center rounded-full p-0 text-[10px]">
                            {unread}
                        </Badge>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-0">
                <div className="flex items-center justify-between border-b px-4 py-3">
                    <p className="text-sm font-semibold">Notifications</p>
                    {unread > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
                            onClick={markAllRead}
                        >
                            <CheckCheck className="mr-1 h-3 w-3" />
                            Mark all read
                        </Button>
                    )}
                </div>
                <div className="divide-y">
                    {notifications.map((n) => (
                        <div
                            key={n.id}
                            className={cn(
                                'flex gap-3 px-4 py-3 text-sm transition-colors hover:bg-muted/50 cursor-pointer',
                                !n.read && 'bg-primary/5'
                            )}
                        >
                            <div className={cn(
                                'mt-1 h-2 w-2 shrink-0 rounded-full',
                                n.read ? 'bg-transparent' : 'bg-primary'
                            )} />
                            <div className="flex-1 space-y-0.5">
                                <p className={cn('font-medium leading-none', !n.read && 'text-foreground')}>
                                    {n.title}
                                </p>
                                <p className="text-xs text-muted-foreground">{n.desc}</p>
                                <p className="text-[10px] text-muted-foreground">{n.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="border-t p-2">
                    <Button variant="ghost" size="sm" className="w-full text-xs text-muted-foreground">
                        View all notifications
                    </Button>
                </div>
            </PopoverContent>
        </Popover>
    )
}

// ── Search bar ────────────────────────────────────────────────────────────────

function GlobalSearch() {
    const [open, setOpen] = useState(false)
    const [query, setQuery] = useState('')

    return (
        <>
            {/* Desktop */}
            <div className="relative hidden md:block">
                <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder="Search..."
                    className="h-8 w-48 rounded-lg pl-8 text-sm focus:w-64 transition-all duration-200 bg-muted/50 border-0 focus-visible:ring-1"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
                {query && (
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 h-6 w-6 -translate-y-1/2"
                        onClick={() => setQuery('')}
                    >
                        <X className="h-3 w-3" />
                    </Button>
                )}
            </div>

            {/* Mobile */}
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-foreground md:hidden"
                onClick={() => setOpen(true)}
            >
                <Search className="h-4 w-4" />
            </Button>

            {open && (
                <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden">
                    <div className="flex items-center gap-2 border-b p-4">
                        <Search className="h-4 w-4 text-muted-foreground" />
                        <Input
                            autoFocus
                            placeholder="Search..."
                            className="border-0 p-0 focus-visible:ring-0"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                    </div>
                </div>
            )}
        </>
    )
}

// ── Breadcrumb ────────────────────────────────────────────────────────────────

function Breadcrumb() {
    const items = useBreadcrumb()

    if (items.length === 0) return null

    return (
        <nav className="hidden items-center gap-1 text-sm md:flex">
            {items.map((item: any, i: any) => (
                <div key={item.href} className="flex items-center gap-1">
                    {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50" />}
                    {item.isLast ? (
                        <span className="font-medium text-foreground">{item.label}</span>
                    ) : (
                        <Link
                            href={item.href}
                            className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {item.label}
                        </Link>
                    )}
                </div>
            ))}
        </nav>
    )
}

// ── User menu ─────────────────────────────────────────────────────────────────

function UserMenu() {
    const { user, logout, isAuthenticated } = useAuthStore()
    const router = useRouter()

    const initials = user?.name
        ? user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2)
        : '?'

    if (!isAuthenticated()) {
        return (
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" asChild>
                    <Link href="/login">Login</Link>
                </Button>
                <Button size="sm" asChild>
                    <Link href="/register">Register</Link>
                </Button>
            </div>
        )
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 gap-2 rounded-lg px-2 hover:bg-accent">
                    <Avatar className="h-6 w-6">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback className="text-[10px] bg-primary text-primary-foreground">
                            {initials}
                        </AvatarFallback>
                    </Avatar>
                    <div className="hidden flex-col items-start text-left md:flex">
                        <span className="text-xs font-medium leading-none">{user?.name}</span>
                        <span className="text-[10px] text-muted-foreground leading-none mt-0.5">{user?.role}</span>
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                    <div className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium">{user?.name}</span>
                        <span className="text-xs font-normal text-muted-foreground">{user?.email}</span>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <Link href="/profile" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" /> Profile
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/settings" className="cursor-pointer">
                        <Settings className="mr-2 h-4 w-4" /> Settings
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    className="text-destructive focus:text-destructive cursor-pointer"
                    onClick={() => { logout(); router.push('/login') }}
                >
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

// ── AppBar ────────────────────────────────────────────────────────────────────

export default function AppBar() {
    const { sidebarCollapsed, toggleSidebar, setMobileSidebarOpen } = useUIStore()

    return (
        <header className="flex h-14 shrink-0 items-center gap-2 border-b bg-card/80 px-4 backdrop-blur-sm">

            {/* Desktop: sidebar collapse toggle */}
            <Button
                variant="ghost"
                size="icon"
                className="hidden h-8 w-8 text-muted-foreground hover:text-foreground lg:flex"
                onClick={toggleSidebar}
            >
                {sidebarCollapsed
                    ? <PanelLeftOpen className="h-4 w-4" />
                    : <PanelLeftClose className="h-4 w-4" />
                }
            </Button>

            {/* Mobile: hamburger */}
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground lg:hidden"
                onClick={() => setMobileSidebarOpen(true)}
            >
                <Menu className="h-4 w-4" />
            </Button>

            <Separator orientation="vertical" className="mx-1 h-5 hidden lg:block" />

            {/* Breadcrumb */}
            <Breadcrumb />

            {/* Spacer */}
            <div className="flex-1" />

            {/* Right actions */}
            <div className="flex items-center gap-1">
                <GlobalSearch />
                <Separator orientation="vertical" className="mx-1 h-5" />
                <ThemeSwitcher />
                <NotificationBell />
                <Separator orientation="vertical" className="mx-1 h-5" />

            </div>
        </header>
    )
}