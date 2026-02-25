'use client'

import { Search, X, SlidersHorizontal, AlignJustify } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent,
    DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
    Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from '@/components/ui/tooltip'
import type { DatagridToolbarProps, DatagridDensity } from './types'

// Cycle order: compact → normal → comfortable → compact
const densityCycle: DatagridDensity[] = ['compact', 'normal', 'comfortable']

const densityLabel: Record<DatagridDensity, string> = {
    compact: 'Compact',
    normal: 'Normal',
    comfortable: 'Comfortable',
}

export function DatagridToolbar<TData>({
    table,
    searchKey,
    searchPlaceholder = 'Search...',
    toolbar,
    density,
    onDensityChange,
}: DatagridToolbarProps<TData>) {
    const isFiltered = table.getState().columnFilters.length > 0
    const searchValue = searchKey
        ? (table.getColumn(searchKey)?.getFilterValue() as string) ?? ''
        : ''

    const cycleDensity = () => {
        const idx = densityCycle.indexOf(density)
        onDensityChange(densityCycle[(idx + 1) % densityCycle.length])
    }

    return (
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b">
            <div className="flex flex-1 items-center gap-2">

                {/* Search */}
                {searchKey && (
                    <div className="relative">
                        <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder={searchPlaceholder}
                            value={searchValue}
                            onChange={(e) =>
                                table.getColumn(searchKey)?.setFilterValue(e.target.value)
                            }
                            className="h-8 w-52 pl-8 text-sm bg-muted/50 border-0 focus-visible:ring-1"
                        />
                        {searchValue && (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="absolute right-1 top-1/2 h-6 w-6 -translate-y-1/2"
                                onClick={() => table.getColumn(searchKey)?.setFilterValue('')}
                            >
                                <X className="h-3 w-3" />
                            </Button>
                        )}
                    </div>
                )}

                {/* Active filter badge */}
                {isFiltered && (
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2 text-xs text-muted-foreground"
                        onClick={() => table.resetColumnFilters()}
                    >
                        Clear filters
                        <Badge variant="secondary" className="ml-1.5 h-4 px-1 text-[10px]">
                            {table.getState().columnFilters.length}
                        </Badge>
                    </Button>
                )}
            </div>

            <div className="flex items-center gap-1">
                {/* Extra toolbar actions */}
                {toolbar}

                <TooltipProvider delayDuration={0}>

                    {/* Density — icon toggle, cycles through 3 modes */}
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-foreground"
                                onClick={cycleDensity}
                            >
                                <AlignJustify className="h-4 w-4" />
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="text-xs">
                            Density: <span className="font-semibold">{densityLabel[density]}</span>
                            <span className="ml-1 opacity-50">
                                → {densityLabel[densityCycle[(densityCycle.indexOf(density) + 1) % densityCycle.length]]}
                            </span>
                        </TooltipContent>
                    </Tooltip>

                    {/* Column visibility — icon + dropdown */}
                    <DropdownMenu>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 text-muted-foreground hover:text-foreground"
                                    >
                                        <SlidersHorizontal className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                            </TooltipTrigger>
                            <TooltipContent side="bottom" className="text-xs">
                                Toggle columns
                            </TooltipContent>
                        </Tooltip>
                        <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuLabel className="text-xs">Toggle columns</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {table
                                .getAllColumns()
                                .filter((col) => col.getCanHide())
                                .map((col) => (
                                    <DropdownMenuCheckboxItem
                                        key={col.id}
                                        className="text-xs capitalize"
                                        checked={col.getIsVisible()}
                                        onCheckedChange={(val) => col.toggleVisibility(val)}
                                    >
                                        {col.id}
                                    </DropdownMenuCheckboxItem>
                                ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                </TooltipProvider>
            </div>
        </div>
    )
}