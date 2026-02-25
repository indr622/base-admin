'use client'

import { useState, useEffect } from 'react'
import {
    useReactTable, getCoreRowModel, getFilteredRowModel,
    getSortedRowModel, getPaginationRowModel, flexRender,
    type SortingState, type ColumnFiltersState,
    type VisibilityState, type RowSelectionState,
    type ColumnSizingState, type ColumnOrderState,
} from '@tanstack/react-table'
import {
    DndContext, PointerSensor, useSensor, useSensors,
    closestCenter, type DragEndEvent,
} from '@dnd-kit/core'
import {
    SortableContext, horizontalListSortingStrategy,
    useSortable, arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, SearchX } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Checkbox } from '@/components/ui/checkbox'
import { DatagridToolbar } from './DatagridToolbar'
import { DatagridPagination } from './DatagridPagination'
import { DatagridSkeleton } from './DatagridSkeleton'
import type { DatagridProps, DatagridDensity } from './types'
import { DatagridEditableCell } from './DatagridEditableCell'

// ── Density config ────────────────────────────────────────────────────────────

const densityClass: Record<DatagridDensity, string> = {
    compact: 'py-1',
    normal: 'py-2.5',
    comfortable: 'py-4',
}

const densityHeaderClass: Record<DatagridDensity, string> = {
    compact: 'h-8',
    normal: 'h-10',
    comfortable: 'h-12',
}

// ── Draggable header cell ─────────────────────────────────────────────────────

function DraggableHeader({
    header,
    enableColumnResizing,
    density,
}: {
    header: any
    enableColumnResizing: boolean
    density: DatagridDensity
}) {
    const {
        attributes, listeners, setNodeRef,
        transform, transition, isDragging,
    } = useSortable({ id: header.column.id })

    const isDraggable = header.column.id !== 'select'

    return (
        <th
            ref={setNodeRef}
            style={{
                width: header.getSize(),
                transform: CSS.Transform.toString(transform),
                transition,
                opacity: isDragging ? 0.5 : 1,
                zIndex: isDragging ? 10 : undefined,
            }}
            className={cn(
                'relative px-3 text-left align-middle text-xs font-semibold',
                'text-muted-foreground whitespace-nowrap select-none group',
                densityHeaderClass[density],
            )}
        >
            <div className="flex items-center gap-1">
                {isDraggable && (
                    <span
                        {...attributes}
                        {...listeners}
                        className={cn(
                            'inline-flex cursor-grab active:cursor-grabbing touch-none',
                            'opacity-0 group-hover:opacity-40 hover:!opacity-100 transition-opacity',
                            '-ml-1 p-0.5 rounded',
                        )}
                    >
                        <GripVertical className="h-3 w-3" />
                    </span>
                )}
                {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())
                }
            </div>

            {enableColumnResizing && header.column.getCanResize() && (
                <div
                    onMouseDown={header.getResizeHandler()}
                    onTouchStart={header.getResizeHandler()}
                    className={cn(
                        'absolute right-0 top-0 h-full w-1 cursor-col-resize select-none touch-none transition-colors',
                        header.column.getIsResizing()
                            ? 'bg-primary'
                            : 'bg-transparent group-hover:bg-border',
                    )}
                />
            )}
        </th>
    )
}

// ── Datagrid ──────────────────────────────────────────────────────────────────

export function Datagrid<TData>({
    columns,
    data,
    isLoading,
    searchKey,
    searchPlaceholder,
    toolbar,
    onRowSelectionChange,
    pageSize = 10,
    enableColumnResizing = true,
    enableColumnDragging = true,
    defaultDensity = 'normal',
    enableInlineEdit = false,
    onRowUpdate,
}: DatagridProps<TData>) {
    const [sorting, setSorting] = useState<SortingState>([])
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
    const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
    const [rowSelection, setRowSelection] = useState<RowSelectionState>({})
    const [columnSizing, setColumnSizing] = useState<ColumnSizingState>({})
    const [columnOrder, setColumnOrder] = useState<ColumnOrderState>([])
    const [density, setDensity] = useState<DatagridDensity>(defaultDensity)

    const allColumns = [
        {
            id: 'select',
            header: ({ table }: any) => (
                <Checkbox
                    checked={
                        table.getIsAllPageRowsSelected() ||
                        (table.getIsSomePageRowsSelected() && 'indeterminate')
                    }
                    onCheckedChange={(val) => table.toggleAllPageRowsSelected(!!val)}
                    aria-label="Select all"
                />
            ),
            cell: ({ row }: any) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(val) => row.toggleSelected(!!val)}
                    aria-label="Select row"
                    onClick={(e: any) => e.stopPropagation()}
                />
            ),
            enableSorting: false,
            enableHiding: false,
            enableResizing: false,
            size: 40,
            minSize: 40,
            maxSize: 40,
        },
        ...columns,
    ]

    const table = useReactTable({
        data,
        columns: allColumns as any,
        state: { sorting, columnFilters, columnVisibility, rowSelection, columnSizing, columnOrder },
        enableColumnResizing,
        columnResizeMode: 'onChange',
        onColumnSizingChange: setColumnSizing,
        onColumnOrderChange: setColumnOrder,
        enableRowSelection: true,
        onRowSelectionChange: setRowSelection,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        onColumnVisibilityChange: setColumnVisibility,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        initialState: { pagination: { pageSize } },
    })

    useEffect(() => {
        setColumnOrder(table.getAllLeafColumns().map((c) => c.id))
    }, [])

    useEffect(() => {
        if (!onRowSelectionChange) return
        onRowSelectionChange(table.getSelectedRowModel().rows.map((r) => r.original))
    }, [rowSelection])

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
    )

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event
        if (!over || active.id === over.id) return
        setColumnOrder((prev) => {
            const oldIndex = prev.indexOf(active.id as string)
            const newIndex = prev.indexOf(over.id as string)
            return arrayMove(prev, oldIndex, newIndex)
        })
    }

    const headerIds = table.getFlatHeaders().map((h) => h.column.id)

    if (isLoading) {
        return (
            <div className="rounded-lg border bg-card overflow-hidden">
                <DatagridSkeleton cols={columns.length + 1} />
            </div>
        )
    }

    return (
        <div className="rounded-lg border bg-card overflow-hidden">

            <DatagridToolbar
                table={table}
                searchKey={searchKey}
                searchPlaceholder={searchPlaceholder}
                toolbar={toolbar}
                density={density}
                onDensityChange={setDensity}
            />

            <div className="overflow-auto">
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <table
                        className="w-full text-sm"
                        style={{
                            tableLayout: 'fixed',
                            minWidth: enableColumnResizing ? table.getTotalSize() : undefined,
                        }}
                    >
                        <thead className="bg-muted/50 border-b">
                            {table.getHeaderGroups().map((headerGroup) => (
                                <SortableContext
                                    key={headerGroup.id}
                                    items={headerIds}
                                    strategy={horizontalListSortingStrategy}
                                >
                                    <tr>
                                        {headerGroup.headers.map((header) =>
                                            enableColumnDragging ? (
                                                <DraggableHeader
                                                    key={header.id}
                                                    header={header}
                                                    enableColumnResizing={enableColumnResizing}
                                                    density={density}
                                                />
                                            ) : (
                                                <th
                                                    key={header.id}
                                                    style={{ width: header.getSize() }}
                                                    className={cn(
                                                        'relative px-3 text-left align-middle text-xs font-semibold',
                                                        'text-muted-foreground whitespace-nowrap select-none group',
                                                        densityHeaderClass[density],
                                                    )}
                                                >
                                                    {header.isPlaceholder
                                                        ? null
                                                        : flexRender(header.column.columnDef.header, header.getContext())
                                                    }
                                                    {enableColumnResizing && header.column.getCanResize() && (
                                                        <div
                                                            onMouseDown={header.getResizeHandler()}
                                                            onTouchStart={header.getResizeHandler()}
                                                            className={cn(
                                                                'absolute right-0 top-0 h-full w-1 cursor-col-resize select-none touch-none transition-colors',
                                                                header.column.getIsResizing() ? 'bg-primary' : 'bg-transparent group-hover:bg-border',
                                                            )}
                                                        />
                                                    )}
                                                </th>
                                            )
                                        )}
                                    </tr>
                                </SortableContext>
                            ))}
                        </thead>

                        <tbody>
                            {table.getRowModel().rows.length ? (
                                table.getRowModel().rows.map((row) => (
                                    <tr
                                        key={row.id}
                                        data-state={row.getIsSelected() && 'selected'}
                                        className={cn(
                                            'border-b transition-colors',
                                            'hover:bg-muted/40 cursor-pointer',
                                            'data-[state=selected]:bg-primary/5',
                                        )}
                                    >
                                        {row.getVisibleCells().map((cell) => {
                                            const editConfig = (cell.column.columnDef.meta as any)?.editConfig
                                            const isEditable = enableInlineEdit && editConfig !== undefined && cell.column.id !== 'select'
                                            return (
                                                <td
                                                    key={cell.id}
                                                    style={{ width: cell.column.getSize() }}
                                                    className={cn(
                                                        'px-3 align-middle text-sm overflow-hidden',
                                                        !isEditable && 'text-ellipsis whitespace-nowrap',
                                                        densityClass[density],
                                                    )}
                                                >
                                                    {isEditable ? (
                                                        <DatagridEditableCell
                                                            value={cell.getValue()}
                                                            rowIndex={row.index}
                                                            columnId={cell.column.id}
                                                            editConfig={editConfig}
                                                            onUpdate={onRowUpdate ?? (() => { })}
                                                        />
                                                    ) : (
                                                        flexRender(cell.column.columnDef.cell, cell.getContext())
                                                    )}
                                                </td>
                                            )
                                        })}
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={columns.length + 1}
                                        className="h-40 text-center"
                                    >
                                        <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                                            <SearchX className="h-8 w-8 opacity-30" />
                                            <p className="text-sm font-medium">No results found</p>
                                            <p className="text-xs opacity-60">Try adjusting your search or filters</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </DndContext>
            </div>

            <DatagridPagination table={table} />
        </div>
    )
}