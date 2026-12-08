import * as React from 'react'
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
  MoreHorizontal,
  Search,
} from 'lucide-react'
import { toast } from 'sonner'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { NextAdminPageShell } from './page-shell'

const topChannels = [
  {
    source: 'Google Organic',
    visitors: '3.5K',
    revenues: '$4,220',
    sales: 590,
    conversion: '4.8%',
    color: 'bg-blue-500',
  },
  {
    source: 'X (Twitter)',
    visitors: '2.2K',
    revenues: '$3,180',
    sales: 467,
    conversion: '4.3%',
    color: 'bg-sky-500',
  },
  {
    source: 'GitHub Sponsors',
    visitors: '2.1K',
    revenues: '$4,690',
    sales: 420,
    conversion: '3.7%',
    color: 'bg-emerald-500',
  },
  {
    source: 'Vimeo Referral',
    visitors: '1.5K',
    revenues: '$2,580',
    sales: 389,
    conversion: '2.5%',
    color: 'bg-amber-500',
  },
  {
    source: 'Facebook Ads',
    visitors: '3.5K',
    revenues: '$6,768',
    sales: 390,
    conversion: '4.2%',
    color: 'bg-indigo-500',
  },
]

const recentInvoices = [
  {
    id: 'INV-2026-014',
    client: 'Apex Motors Ltd.',
    pkg: 'Enterprise Fleet',
    date: 'Dec 01, 2026',
    amount: '$1,490.00',
    status: 'Paid',
  },
  {
    id: 'INV-2026-013',
    client: 'Nordic Auto Care',
    pkg: 'Pro Workshop',
    date: 'Nov 28, 2026',
    amount: '$640.00',
    status: 'Pending',
  },
  {
    id: 'INV-2026-012',
    client: 'Metro Diagnostics',
    pkg: 'Standard Suite',
    date: 'Nov 24, 2026',
    amount: '$320.00',
    status: 'Paid',
  },
  {
    id: 'INV-2026-011',
    client: 'Summit Fleet Ops',
    pkg: 'Enterprise Fleet',
    date: 'Nov 19, 2026',
    amount: '$1,490.00',
    status: 'Overdue',
  },
]

const teamRoster = [
  {
    name: 'Liam Carter',
    email: 'liam.carter@nextadmin.dev',
    initials: 'LC',
    role: 'Lead Architect',
    department: 'Engineering',
    status: 'Active',
  },
  {
    name: 'Maya Lin',
    email: 'maya.lin@nextadmin.dev',
    initials: 'ML',
    role: 'Product Designer',
    department: 'Design',
    status: 'Active',
  },
  {
    name: 'Noah Patel',
    email: 'noah.patel@nextadmin.dev',
    initials: 'NP',
    role: 'Operations Analyst',
    department: 'Operations',
    status: 'On Leave',
  },
  {
    name: 'Sofia Rossi',
    email: 'sofia.rossi@nextadmin.dev',
    initials: 'SR',
    role: 'Account Director',
    department: 'Sales',
    status: 'Active',
  },
]

function getStatusBadgeVariant(status: string) {
  switch (status) {
    case 'Paid':
    case 'Active':
      return 'default' as const
    case 'Pending':
    case 'On Leave':
      return 'secondary' as const
    case 'Overdue':
    case 'Inactive':
      return 'destructive' as const
    default:
      return 'outline' as const
  }
}

export function BasicTablesPage() {
  return (
    <NextAdminPageShell
      title='Basic Tables'
      description='Clean structured tables for acquisition channels, invoices, and team rosters.'
      breadcrumb={['Tables', 'Basic Tables']}
    >
      <Card>
        <CardHeader>
          <CardTitle>Top Channels</CardTitle>
          <CardDescription>
            Acquisition traffic, revenue contribution, and conversion rates.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Source</TableHead>
                <TableHead className='text-right'>Visitors</TableHead>
                <TableHead className='text-right'>Revenues</TableHead>
                <TableHead className='text-right'>Sales</TableHead>
                <TableHead className='text-right'>Conversion</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topChannels.map((row) => (
                <TableRow key={row.source}>
                  <TableCell className='font-medium'>
                    <div className='flex items-center gap-2.5'>
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${row.color}`}
                      />
                      {row.source}
                    </div>
                  </TableCell>
                  <TableCell className='text-right'>{row.visitors}</TableCell>
                  <TableCell className='text-right font-medium text-emerald-600 dark:text-emerald-400'>
                    {row.revenues}
                  </TableCell>
                  <TableCell className='text-right'>{row.sales}</TableCell>
                  <TableCell className='text-right'>{row.conversion}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className='grid gap-6 lg:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Recent Invoices</CardTitle>
            <CardDescription>
              Latest billing records and settlement statuses.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentInvoices.map((inv) => (
                  <TableRow key={inv.id}>
                    <TableCell className='font-mono text-xs'>
                      {inv.id}
                    </TableCell>
                    <TableCell>
                      <div className='font-medium'>{inv.client}</div>
                      <div className='text-muted-foreground text-xs'>
                        {inv.pkg} · {inv.date}
                      </div>
                    </TableCell>
                    <TableCell className='font-medium'>{inv.amount}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(inv.status)}>
                        {inv.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Team Roster</CardTitle>
            <CardDescription>
              Core workspace members and current availability.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teamRoster.map((member) => (
                  <TableRow key={member.email}>
                    <TableCell>
                      <div className='flex items-center gap-3'>
                        <Avatar className='h-8 w-8'>
                          <AvatarFallback className='text-xs'>
                            {member.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className='font-medium'>{member.name}</div>
                          <div className='text-muted-foreground text-xs'>
                            {member.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className='text-sm'>{member.role}</div>
                      <div className='text-muted-foreground text-xs'>
                        {member.department}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(member.status)}>
                        {member.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </NextAdminPageShell>
  )
}

interface OrderRecord {
  id: string
  customer: string
  email: string
  department: string
  amount: number
  status: 'Active' | 'Pending' | 'Inactive'
  date: string
}

const dataTableRows: OrderRecord[] = [
  {
    id: 'ORD-9012',
    customer: 'Elena Vance',
    email: 'elena@vanceauto.com',
    department: 'Engineering',
    amount: 2450,
    status: 'Active',
    date: '2026-12-01',
  },
  {
    id: 'ORD-9013',
    customer: 'Marcus Thorne',
    email: 'marcus@thornefleet.io',
    department: 'Operations',
    amount: 1280,
    status: 'Pending',
    date: '2026-11-29',
  },
  {
    id: 'ORD-9014',
    customer: 'Clara Chen',
    email: 'clara@chenlabs.dev',
    department: 'Design',
    amount: 3920,
    status: 'Active',
    date: '2026-11-27',
  },
  {
    id: 'ORD-9015',
    customer: 'David Okafor',
    email: 'david@okaforgroup.co',
    department: 'Sales',
    amount: 870,
    status: 'Inactive',
    date: '2026-11-25',
  },
  {
    id: 'ORD-9016',
    customer: 'Hannah Brooks',
    email: 'hannah@brooksmotors.com',
    department: 'Operations',
    amount: 1960,
    status: 'Active',
    date: '2026-11-22',
  },
  {
    id: 'ORD-9017',
    customer: 'Lucas Meyer',
    email: 'lucas@meyertech.de',
    department: 'Engineering',
    amount: 4120,
    status: 'Pending',
    date: '2026-11-20',
  },
  {
    id: 'ORD-9018',
    customer: 'Priya Nair',
    email: 'priya@nairanalytics.in',
    department: 'Design',
    amount: 1540,
    status: 'Active',
    date: '2026-11-18',
  },
  {
    id: 'ORD-9019',
    customer: 'Samuel Wright',
    email: 'sam@wrightlogistics.uk',
    department: 'Sales',
    amount: 690,
    status: 'Inactive',
    date: '2026-11-15',
  },
]

type SortKey = 'customer' | 'amount' | 'date'

export function DataTablesPage() {
  const [searchQuery, setSearchQuery] = React.useState('')
  const [statusFilter, setStatusFilter] = React.useState('all')
  const [deptFilter, setDeptFilter] = React.useState('all')
  const [sortKey, setSortKey] = React.useState<SortKey>('date')
  const [sortAsc, setSortAsc] = React.useState(false)
  const [selectedIds, setSelectedIds] = React.useState<string[]>([])
  const [page, setPage] = React.useState(1)
  const pageSize = 5

  const filteredRows = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const filtered = dataTableRows.filter((row) => {
      const matchesSearch =
        !q ||
        row.id.toLowerCase().includes(q) ||
        row.customer.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q)
      const matchesStatus =
        statusFilter === 'all' || row.status === statusFilter
      const matchesDept =
        deptFilter === 'all' || row.department === deptFilter
      return matchesSearch && matchesStatus && matchesDept
    })

    return [...filtered].sort((a, b) => {
      const dir = sortAsc ? 1 : -1
      if (sortKey === 'amount') return (a.amount - b.amount) * dir
      return a[sortKey].localeCompare(b[sortKey]) * dir
    })
  }, [searchQuery, statusFilter, deptFilter, sortKey, sortAsc])

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize))
  const currentPage = Math.min(page, totalPages)
  const pagedRows = filteredRows.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev)
    } else {
      setSortKey(key)
      setSortAsc(true)
    }
  }

  const toggleAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(pagedRows.map((r) => r.id))
    } else {
      setSelectedIds([])
    }
  }

  const toggleRow = (id: string, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? [...prev, id] : prev.filter((item) => item !== id)
    )
  }

  return (
    <NextAdminPageShell
      title='Data Tables'
      description='Searchable, filterable, and sortable data table with row selection and pagination.'
      breadcrumb={['Tables', 'Data Tables']}
      actions={
        <Button
          variant='outline'
          onClick={() =>
            toast.success(`Exported ${filteredRows.length} records to CSV.`)
          }
        >
          <Download className='mr-2 h-4 w-4' />
          Export CSV
        </Button>
      }
    >
      <Card>
        <CardHeader>
          <div className='flex flex-col gap-3 md:flex-row md:items-center md:justify-between'>
            <div className='relative w-full md:max-w-xs'>
              <Search className='text-muted-foreground absolute top-2.5 left-3 h-4 w-4' />
              <Input
                placeholder='Search ID, customer, email...'
                className='pl-9'
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setPage(1)
                }}
              />
            </div>
            <div className='flex flex-wrap items-center gap-2'>
              <Select
                value={statusFilter}
                onValueChange={(v) => {
                  setStatusFilter(v)
                  setPage(1)
                }}
              >
                <SelectTrigger className='w-[140px]'>
                  <SelectValue placeholder='Status' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='all'>All Statuses</SelectItem>
                  <SelectItem value='Active'>Active</SelectItem>
                  <SelectItem value='Pending'>Pending</SelectItem>
                  <SelectItem value='Inactive'>Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={deptFilter}
                onValueChange={(v) => {
                  setDeptFilter(v)
                  setPage(1)
                }}
              >
                <SelectTrigger className='w-[155px]'>
                  <SelectValue placeholder='Department' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='all'>All Departments</SelectItem>
                  <SelectItem value='Engineering'>Engineering</SelectItem>
                  <SelectItem value='Operations'>Operations</SelectItem>
                  <SelectItem value='Design'>Design</SelectItem>
                  <SelectItem value='Sales'>Sales</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className='space-y-4'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className='w-10'>
                  <Checkbox
                    checked={
                      pagedRows.length > 0 &&
                      pagedRows.every((r) => selectedIds.includes(r.id))
                    }
                    onCheckedChange={(checked) => toggleAll(Boolean(checked))}
                  />
                </TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>
                  <button
                    type='button'
                    onClick={() => toggleSort('customer')}
                    className='inline-flex items-center gap-1 font-medium hover:underline'
                  >
                    Customer
                    <ArrowUpDown className='h-3.5 w-3.5' />
                  </button>
                </TableHead>
                <TableHead>Department</TableHead>
                <TableHead>
                  <button
                    type='button'
                    onClick={() => toggleSort('date')}
                    className='inline-flex items-center gap-1 font-medium hover:underline'
                  >
                    Date
                    <ArrowUpDown className='h-3.5 w-3.5' />
                  </button>
                </TableHead>
                <TableHead className='text-right'>
                  <button
                    type='button'
                    onClick={() => toggleSort('amount')}
                    className='inline-flex items-center gap-1 font-medium hover:underline'
                  >
                    Amount
                    <ArrowUpDown className='h-3.5 w-3.5' />
                  </button>
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead className='w-10 text-right'>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pagedRows.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className='text-muted-foreground h-24 text-center'
                  >
                    No matching records found.
                  </TableCell>
                </TableRow>
              ) : (
                pagedRows.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedIds.includes(row.id)}
                        onCheckedChange={(checked) =>
                          toggleRow(row.id, Boolean(checked))
                        }
                      />
                    </TableCell>
                    <TableCell className='font-mono text-xs'>{row.id}</TableCell>
                    <TableCell>
                      <div className='font-medium'>{row.customer}</div>
                      <div className='text-muted-foreground text-xs'>
                        {row.email}
                      </div>
                    </TableCell>
                    <TableCell>{row.department}</TableCell>
                    <TableCell className='text-muted-foreground text-sm'>
                      {row.date}
                    </TableCell>
                    <TableCell className='text-right font-medium'>
                      ${row.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(row.status)}>
                        {row.status}
                      </Badge>
                    </TableCell>
                    <TableCell className='text-right'>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant='ghost' size='icon'>
                            <MoreHorizontal className='h-4 w-4' />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align='end'>
                          <DropdownMenuItem
                            onClick={() =>
                              toast.info(`Viewing details for ${row.id}`)
                            }
                          >
                            View details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() =>
                              toast.success(`Invoice copied for ${row.customer}`)
                            }
                          >
                            Copy invoice ID
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          <div className='flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between'>
            <p className='text-muted-foreground text-xs'>
              Showing {pagedRows.length} of {filteredRows.length} records (
              {selectedIds.length} selected)
            </p>
            <div className='flex items-center gap-2'>
              <Button
                variant='outline'
                size='sm'
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className='mr-1 h-4 w-4' />
                Previous
              </Button>
              <span className='text-xs font-medium'>
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant='outline'
                size='sm'
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
                <ChevronRight className='ml-1 h-4 w-4' />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </NextAdminPageShell>
  )
}
