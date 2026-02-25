'use client'

import { Datagrid, DatagridColumnHeader } from '@/components/shared/datagrid'
import type { ColumnDef } from '@tanstack/react-table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

// ── Type ──────────────────────────────────────────────────────────────────────

type User = {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'inactive'
  createdAt: string
}

// ── Mock data ─────────────────────────────────────────────────────────────────

const data: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'active', createdAt: '2024-01-10' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'Manager', status: 'active', createdAt: '2024-01-15' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'inactive', createdAt: '2024-02-01' },
  { id: '4', name: 'Alice Brown', email: 'alice@example.com', role: 'User', status: 'active', createdAt: '2024-02-10' },
]

// ── Columns ───────────────────────────────────────────────────────────────────

const columns: ColumnDef<User>[] = [
  {
    accessorKey: 'name',
    header: ({ column }) => <DatagridColumnHeader column={column} title="Name" />,
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue('name')}</div>
    ),
    meta: {
      editConfig: { type: 'text' }
    },
  },
  {
    accessorKey: 'email',
    header: ({ column }) => <DatagridColumnHeader column={column} title="Email" />,
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.getValue('email')}</span>
    ),
  },
  {
    accessorKey: 'role',
    header: ({ column }) => <DatagridColumnHeader column={column} title="Role" />,
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DatagridColumnHeader column={column} title="Status" />,
    meta: {
      editConfig: {
        type: 'select',
        options: [
          { label: 'Active', value: 'active' },
          { label: 'Inactive', value: 'inactive' },
        ]
      }
    },
    cell: ({ row }) => {
      const status = row.getValue('status') as string
      return (
        <Badge variant={status === 'active' ? 'default' : 'secondary'}>
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: 'createdAt',
    header: ({ column }) => <DatagridColumnHeader column={column} title="Created" />,
  },
  {
    id: 'actions',
    enableHiding: false,
    enableSorting: false,
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-7 w-7">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem>
            <Pencil className="mr-2 h-4 w-4" /> Edit
          </DropdownMenuItem>
          <DropdownMenuItem className="text-destructive focus:text-destructive">
            <Trash2 className="mr-2 h-4 w-4" /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function UsersPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Users</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Manage your users</p>
        </div>
      </div>

      <Datagrid<User>
        columns={columns}
        data={data}
        searchKey="name"
        searchPlaceholder="Search users..."
        enableInlineEdit={true}
        toolbar={
          <Button size="sm" className="h-8">
            + Add User
          </Button>
        }
        onRowSelectionChange={(rows) => console.log('selected:', rows)}
      />
    </div>
  )
}