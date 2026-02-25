'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { cn } from '@/lib/utils'
import { Check, X } from 'lucide-react'
import type { DatagridEditConfig } from './types'

type Props = {
    value: unknown
    rowIndex: number
    columnId: string
    editConfig?: DatagridEditConfig
    onUpdate: (rowIndex: number, columnId: string, value: unknown) => void
}

export function DatagridEditableCell({ value, rowIndex, columnId, editConfig, onUpdate }: Props) {
    const [isEditing, setIsEditing] = useState(false)
    const [editValue, setEditValue] = useState(String(value ?? ''))
    const [error, setError] = useState<string | null>(null)
    const inputRef = useRef<HTMLInputElement | HTMLSelectElement>(null)

    const type = editConfig?.type ?? 'text'
    const options = editConfig?.options ?? []

    // Focus input when editing starts
    useEffect(() => {
        if (isEditing) {
            setTimeout(() => inputRef.current?.focus(), 0)
        }
    }, [isEditing])

    const startEdit = () => {
        setEditValue(String(value ?? ''))
        setError(null)
        setIsEditing(true)
    }

    const cancel = () => {
        setEditValue(String(value ?? ''))
        setError(null)
        setIsEditing(false)
    }

    const commit = useCallback(() => {
        if (editConfig?.validate) {
            const err = editConfig.validate(editValue)
            if (err) { setError(err); return }
        }
        onUpdate(rowIndex, columnId, type === 'number' ? Number(editValue) : editValue)
        setIsEditing(false)
        setError(null)
    }, [editValue, rowIndex, columnId, editConfig, onUpdate, type])

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') { e.preventDefault(); commit() }
        if (e.key === 'Escape') { e.preventDefault(); cancel() }
    }

    // ── Display mode ──────────────────────────────────────────────────────────

    if (!isEditing) {
        const display = type === 'select'
            ? (options.find((o) => o.value === String(value))?.label ?? String(value ?? '—'))
            : String(value ?? '—')

        return (
            <div
                role="button"
                tabIndex={0}
                onClick={startEdit}
                onKeyDown={(e) => e.key === 'Enter' && startEdit()}
                title="Click to edit"
                className={cn(
                    'group/cell relative min-h-[1.5rem] w-full rounded px-1 -mx-1',
                    'cursor-text select-none transition-colors',
                    'hover:bg-muted/60 hover:outline hover:outline-1 hover:outline-border',
                    'focus:outline focus:outline-2 focus:outline-primary focus:bg-muted/60',
                )}
            >
                <span className="block truncate">{display}</span>
                {/* Edit hint */}
                <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground/0 group-hover/cell:text-muted-foreground/40 transition-colors pointer-events-none">
                    ✎
                </span>
            </div>
        )
    }

    // ── Edit mode ─────────────────────────────────────────────────────────────

    const baseInputClass = cn(
        'w-full rounded border bg-background px-1.5 py-0.5 text-sm',
        'outline-none ring-2 ring-primary focus:ring-primary',
        error ? 'ring-destructive' : 'ring-primary',
    )

    return (
        <div className="relative flex items-center gap-1">
            <div className="flex-1 min-w-0">
                {type === 'select' ? (
                    <select
                        ref={inputRef as React.RefObject<HTMLSelectElement>}
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onBlur={commit}
                        className={cn(baseInputClass, 'cursor-pointer')}
                    >
                        {options.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                ) : (
                    <input
                        ref={inputRef as React.RefObject<HTMLInputElement>}
                        type={type}
                        value={editValue}
                        onChange={(e) => {
                            setEditValue(e.target.value)
                            if (error && editConfig?.validate) {
                                setError(editConfig.validate(e.target.value))
                            }
                        }}
                        onKeyDown={handleKeyDown}
                        onBlur={commit}
                        className={baseInputClass}
                    />
                )}

                {/* Validation error */}
                {error && (
                    <p className="absolute left-0 top-full mt-0.5 z-20 rounded bg-destructive px-1.5 py-0.5 text-[10px] text-destructive-foreground whitespace-nowrap shadow">
                        {error}
                    </p>
                )}
            </div>

            {/* Confirm / Cancel buttons */}
            <button
                onMouseDown={(e) => { e.preventDefault(); commit() }}
                className="h-5 w-5 flex items-center justify-center rounded bg-primary text-primary-foreground hover:bg-primary/90 shrink-0"
            >
                <Check className="h-3 w-3" />
            </button>
            <button
                onMouseDown={(e) => { e.preventDefault(); cancel() }}
                className="h-5 w-5 flex items-center justify-center rounded bg-muted text-muted-foreground hover:bg-muted/80 shrink-0"
            >
                <X className="h-3 w-3" />
            </button>
        </div>
    )
}