'use client'

import {
    ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import type { DatagridPaginationProps } from './types'

const PAGE_SIZES = [10, 20, 30, 50, 100]

export function DatagridPagination<TData>({ table }: DatagridPaginationProps<TData>) {
    const selected = table.getFilteredSelectedRowModel().rows.length
    const total = table.getFilteredRowModel().rows.length

    return (
        <div className="flex items-center justify-between border-t px-4 py-3">

            {/* Row selection info */}
            <div className="text-xs text-muted-foreground">
                {selected > 0
                    ? <>{selected} of {total} row(s) selected</>
                    : <>{total} row(s) total</>
                }
            </div>

            <div className="flex items-center gap-4">
                {/* Rows per page */}
                <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground whitespace-nowrap">Rows per page</span>
                    <Select
                        value={`${table.getState().pagination.pageSize}`}
                        onValueChange={(val) => table.setPageSize(Number(val))}
                    >
                        <SelectTrigger className="h-7 w-16 text-xs">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent side="top">
                            {PAGE_SIZES.map((size) => (
                                <SelectItem key={size} value={`${size}`} className="text-xs">
                                    {size}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* Page info */}
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                    Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
                </span>

                {/* Navigation */}
                <div className="flex items-center gap-1">
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => table.setPageIndex(0)}
                        disabled={!table.getCanPreviousPage()}
                    >
                        <ChevronsLeft className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        <ChevronLeft className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        <ChevronRight className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                        disabled={!table.getCanNextPage()}
                    >
                        <ChevronsRight className="h-3.5 w-3.5" />
                    </Button>
                </div>
            </div>
        </div>
    )
}