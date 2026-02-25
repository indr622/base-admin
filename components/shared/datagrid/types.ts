import type { ColumnDef, Table } from '@tanstack/react-table'

export type DatagridDensity = 'compact' | 'normal' | 'comfortable'

export type DatagridEditType = 'text' | 'number' | 'select' | 'date'

export type DatagridEditConfig = {
    type?: DatagridEditType
    options?: { label: string; value: string }[]  // for select type
    validate?: (value: string) => string | null   // return error msg or null
}

export type DatagridProps<TData> = {
    columns: ColumnDef<TData, any>[]
    data: TData[]
    isLoading?: boolean
    // Toolbar
    searchKey?: string
    searchPlaceholder?: string
    toolbar?: React.ReactNode
    // Row selection
    onRowSelectionChange?: (rows: TData[]) => void
    // Pagination
    pageSize?: number
    // Resize
    enableColumnResizing?: boolean
    // Drag reorder
    enableColumnDragging?: boolean
    // Density
    defaultDensity?: DatagridDensity
    // Inline edit
    enableInlineEdit?: boolean
    onRowUpdate?: (rowIndex: number, columnId: string, value: unknown) => void
}

export type DatagridColumnHeaderProps<TData, TValue> = {
    column: import('@tanstack/react-table').Column<TData, TValue>
    title: string
    className?: string
}

export type DatagridToolbarProps<TData> = {
    table: Table<TData>
    searchKey?: string
    searchPlaceholder?: string
    toolbar?: React.ReactNode
    density: DatagridDensity
    onDensityChange: (d: DatagridDensity) => void
}

export type DatagridPaginationProps<TData> = {
    table: Table<TData>
}