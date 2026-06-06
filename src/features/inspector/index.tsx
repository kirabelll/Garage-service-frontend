import { useMemo, useState } from 'react'
import {
  IconClipboardList,
  IconSearch,
  IconGauge,
  IconAlertTriangle,
  IconCalendar,
} from '@tabler/icons-react'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { ThemeSwitch } from '@/components/theme-switch'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { mockInspections, mockVehicles, mockWorkOrders, vehicleStatusConfig } from '@/data/mock'

const STATUS_FILTERS = [
  { value: 'all', label: 'All inspections' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'draft', label: 'Draft' },
  { value: 'reviewed', label: 'Reviewed' },
] as const

export default function InspectorPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<(typeof STATUS_FILTERS)[number]['value']>('all')
  const [inspections, setInspections] = useState(() => [...mockInspections])
  const [selectedInspectionId, setSelectedInspectionId] = useState(inspections[0]?.id ?? '')

  const filteredInspections = useMemo(() => {
    const query = search.toLowerCase().trim()
    return inspections.filter((inspection) => {
      const matchesQuery =
        inspection.vehiclePlate.toLowerCase().includes(query) ||
        inspection.customerName.toLowerCase().includes(query) ||
        inspection.inspectorName.toLowerCase().includes(query) ||
        inspection.vehicleName.toLowerCase().includes(query)

      const matchesStatus = statusFilter === 'all' || inspection.status === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [search, statusFilter, inspections])

  const totalAssigned = inspections.length
  const inProgress = inspections.filter((inspection) => inspection.status === 'in_progress').length
  const completed = inspections.filter((inspection) => inspection.status === 'completed').length
  const sentToAdminCount = inspections.filter((inspection) => inspection.sentToAdmin).length
  const pendingSendCount = inspections.filter((inspection) => inspection.status !== 'reviewed' && !inspection.sentToAdmin).length
  const activeVehicles = new Set(inspections.map((inspection) => inspection.vehiclePlate)).size
  const recentWork = mockWorkOrders.filter((order) => order.status === 'pending' || order.status === 'assigned').length
  const selectedInspection = inspections.find((inspection) => inspection.id === selectedInspectionId) ?? inspections[0]

  return (
    <>
      <Header>
        <div className="flex items-center gap-2">
          <IconClipboardList className="text-muted-foreground h-5 w-5" />
          <span className="font-semibold">Inspector dashboard</span>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>

      <Main>
        <div className="mb-8 grid gap-6 xl:grid-cols-[1.6fr_0.9fr]">
          <Card className="overflow-hidden bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 text-white shadow-lg shadow-slate-900/40">
            <CardContent className="space-y-6 p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-300">Inspector portal</p>
                  <h1 className="mt-2 text-3xl font-semibold">Today’s inspection overview</h1>
                  <p className="mt-3 max-w-2xl text-sm text-slate-300">
                    Track assigned checks, review the latest findings, and focus on the vehicles that need urgent attention.
                  </p>
                </div>
                <Button variant="secondary" className="rounded-full px-4 py-2 text-sm">
                  <IconGauge className="h-4 w-4" />
                  View workload
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-3xl bg-white/10 p-4 shadow shadow-slate-950/10 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Assigned</p>
                  <p className="mt-3 text-3xl font-semibold">{totalAssigned}</p>
                  <p className="mt-1 text-sm text-slate-300">Inspections in your queue</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-4 shadow shadow-slate-950/10 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-300">In progress</p>
                  <p className="mt-3 text-3xl font-semibold">{inProgress}</p>
                  <p className="mt-1 text-sm text-slate-300">Active inspections now</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-4 shadow shadow-slate-950/10 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Completed</p>
                  <p className="mt-3 text-3xl font-semibold">{completed}</p>
                  <p className="mt-1 text-sm text-slate-300">Closing out today</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-4 shadow shadow-slate-950/10 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Sent to admin</p>
                  <p className="mt-3 text-3xl font-semibold">{sentToAdminCount}</p>
                  <p className="mt-1 text-sm text-slate-300">Reports submitted</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-4 shadow shadow-slate-950/10 backdrop-blur">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-300">Active vehicles</p>
                  <p className="mt-3 text-3xl font-semibold">{activeVehicles}</p>
                  <p className="mt-1 text-sm text-slate-300">Unique plate numbers</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-3 text-slate-900">
                <IconAlertTriangle className="h-5 w-5 text-amber-600" />
                <div>
                  <p className="text-sm font-semibold">Urgent alerts</p>
                  <p className="text-sm text-muted-foreground">Vehicle issues with pending approvals.</p>
                </div>
              </div>
              <div className="grid gap-4">
                <div className="rounded-3xl bg-muted p-4">
                  <p className="text-sm text-muted-foreground">Pending work orders</p>
                  <p className="mt-2 text-2xl font-semibold">{recentWork}</p>
                </div>
                <div className="rounded-3xl border border-muted/60 p-4">
                  <p className="text-sm text-muted-foreground">Next inspection</p>
                  <p className="mt-1 font-semibold">{inspections[0]?.vehicleName ?? 'No active inspection'}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{inspections[0]?.customerName ?? ''}</p>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-950/5 p-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Shift goal</span>
                  <span>{Math.round((completed / Math.max(1, totalAssigned)) * 100)}%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.round((completed / Math.max(1, totalAssigned)) * 100)}%` }} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardContent>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-xl font-semibold">Inspection queue</h2>
                <p className="text-sm text-muted-foreground">Filter by status or search for a specific plate.</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_auto] xl:grid-cols-[1fr_auto_auto_auto]">
                <div className="relative">
                  <Input
                    placeholder="Search by plate, customer, or inspector"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="pr-10"
                  />
                  <IconSearch className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {STATUS_FILTERS.map((option) => (
                    <Button
                      key={option.value}
                      variant={statusFilter === option.value ? 'default' : 'outline'}
                      size='sm'
                      onClick={() => setStatusFilter(option.value)}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6">
          <Card>
            <CardContent className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-muted/60 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    <th className="px-4 py-3">Plate</th>
                    <th className="px-4 py-3">Vehicle</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Inspector</th>
                    <th className="px-4 py-3">Estimate</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredInspections.map((inspection) => {
                    const vehicle = mockVehicles.find((v) => v.plate === inspection.vehiclePlate)
                    const status = vehicle ? vehicleStatusConfig[vehicle.status] : { label: inspection.status, color: 'text-slate-600', bg: 'bg-slate-100' }

                    return (
                      <tr key={inspection.id} className="hover:bg-muted/20 transition-colors">
                        <td className="px-4 py-4 font-medium">{inspection.vehiclePlate}</td>
                        <td className="px-4 py-4">
                          <div>{inspection.vehicleName}</div>
                          <div className="text-muted-foreground text-xs">{vehicle?.make ?? ''}</div>
                        </td>
                        <td className="px-4 py-4">{inspection.customerName}</td>
                        <td className="px-4 py-4">
                          <Badge className={`${status.bg} ${status.color}`}>{status.label}</Badge>
                        </td>
                        <td className="px-4 py-4">{inspection.inspectorName}</td>
                        <td className="px-4 py-4">ETB {inspection.totalEstimate.toLocaleString()}</td>
                        <td className="px-4 py-4">
                          <Button variant="ghost" size='sm' onClick={() => setSelectedInspectionId(inspection.id)}>
                            {inspection.sentToAdmin ? 'Sent' : 'Review'}
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </CardContent>
          </Card>

          {selectedInspection ? (
            <Card>
              <CardContent>
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{selectedInspection.vehicleName}</h3>
                    <p className="text-sm text-muted-foreground">Plate: {selectedInspection.vehiclePlate}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={selectedInspection.sentToAdmin ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}>
                      {selectedInspection.sentToAdmin ? 'Sent to admin' : 'Ready to send'}
                    </Badge>
                    <Badge className="bg-slate-100 text-slate-700">{selectedInspection.status.replace('_', ' ')}</Badge>
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-3 mt-6">
                  <div className="rounded-3xl border border-muted/60 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Inspector</p>
                    <p className="mt-2 font-semibold">{selectedInspection.inspectorName}</p>
                  </div>
                  <div className="rounded-3xl border border-muted/60 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Customer</p>
                    <p className="mt-2 font-semibold">{selectedInspection.customerName}</p>
                  </div>
                  <div className="rounded-3xl border border-muted/60 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Estimated cost</p>
                    <p className="mt-2 font-semibold">ETB {selectedInspection.totalEstimate.toLocaleString()}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h4 className="text-base font-semibold">Findings</h4>
                      <p className="text-sm text-muted-foreground">Review and send this report to admin once ready.</p>
                    </div>
                    <Button
                      size="sm"
                      disabled={selectedInspection.sentToAdmin}
                      onClick={() => {
                        setInspections((current) =>
                          current.map((inspection) =>
                            inspection.id === selectedInspection.id
                              ? { ...inspection, status: 'reviewed', sentToAdmin: true }
                              : inspection,
                          ),
                        )
                      }}
                    >
                      {selectedInspection.sentToAdmin ? 'Already sent' : 'Send to admin'}
                    </Button>
                  </div>
                  <div className="grid gap-4">
                    {selectedInspection.findings.map((finding) => (
                      <div key={finding.id} className="rounded-3xl border border-muted/60 p-4">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="font-semibold">{finding.title}</p>
                            <p className="text-sm text-muted-foreground">{finding.category}</p>
                          </div>
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700">
                            {finding.severity}
                          </span>
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground">{finding.description}</p>
                        <div className="mt-3 flex flex-wrap gap-3 text-sm">
                          <span className="font-semibold">Action:</span>
                          <span>{finding.recommendedAction}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : null}

          <Card>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold">Inspector summary</h3>
                  <p className="text-sm text-muted-foreground">Review upcoming checks and priority metrics.</p>
                </div>
                <IconCalendar className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-muted/80 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Today’s inspections</p>
                  <p className="mt-3 text-3xl font-semibold">{filteredInspections.length}</p>
                </div>
                <div className="rounded-3xl border border-muted/80 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Open work orders</p>
                  <p className="mt-3 text-3xl font-semibold">{recentWork}</p>
                </div>
              </div>
              <div className="rounded-3xl bg-muted p-4">
                <p className="text-sm font-semibold">Pending admin send</p>
                <p className="mt-2 text-3xl font-semibold">{pendingSendCount}</p>
                <p className="mt-1 text-sm text-muted-foreground">Inspections ready to submit from inspector portal.</p>
              </div>
              <div className="rounded-3xl bg-muted p-4 text-sm text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>Focus</span>
                  <span>{Math.round((completed / Math.max(1, totalAssigned)) * 100)}%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${Math.round((completed / Math.max(1, totalAssigned)) * 100)}%` }} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </Main>
    </>
  )
}
