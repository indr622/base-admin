'use client'

import { cn } from '@/lib/utils'
import { ArrowUp, ArrowDown, ChevronsUpDown, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu, DropdownMenuContent, DropdownMenuItem,
    DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { DatagridColumnHeaderProps } from './types'

export function DatagridColumnHeader<TData, TValue>({
    column,
    title,
    className,
}: DatagridColumnHeaderProps<TData, TValue>) {
    if (!column.getCanSort() && !column.getCanHide()) {
        return <span className={cn('text-xs font-semibold', className)}>{title}</span>
    }

    return (
        <div className={cn('flex items-center gap-1', className)}>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="-ml-2 h-7 px-2 text-xs font-semibold data-[state=open]:bg-accent"
                    >
                        {title}
                        {column.getIsSorted() === 'desc' ? (
                            <ArrowDown className="ml-1 h-3 w-3" />
                        ) : column.getIsSorted() === 'asc' ? (
                            <ArrowUp className="ml-1 h-3 w-3" />
                        ) : (
                            <ChevronsUpDown className="ml-1 h-3 w-3 text-muted-foreground/50" />
                        )}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-36">
                    {column.getCanSort() && (
                        <>
                            <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
                                <ArrowUp className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                                Ascending
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
                                <ArrowDown className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                                Descending
                            </DropdownMenuItem>
                        </>
                    )}
                    {column.getCanSort() && column.getCanHide() && <DropdownMenuSeparator />}
                    {column.getCanHide() && (
                        <DropdownMenuItem onClick={() => column.toggleVisibility(false)}>
                            <EyeOff className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                            Hide column
                        </DropdownMenuItem>
                    )}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}