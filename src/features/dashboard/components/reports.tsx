import * as React from 'react'
import { Download, FileSpreadsheet, FileText, Filter } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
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

interface ReportItem {
  id: string
  title: string
  category: 'Financial' | 'Operations' | 'Inventory' | 'Customer'
  period: string
  generatedAt: string
  format: 'PDF' | 'CSV'
  status: 'Ready' | 'Processing'
  size: string
}

const initialReports: ReportItem[] = [
  {
    id: 'RPT-2026-06',
    title: 'Monthly Revenue & Invoice Summary',
    category: 'Financial',
    period: 'June 2026',
    generatedAt: '2026-07-01',
    format: 'PDF',
    status: 'Ready',
    size: '1.4 MB',
  },
  {
    id: 'RPT-2026-05',
    title: 'Technician Utilization & Bay Efficiency',
    category: 'Operations',
    period: 'Q2 2026',
    generatedAt: '2026-06-28',
    format: 'CSV',
    status: 'Ready',
    size: '840 KB',
  },
  {
    id: 'RPT-2026-04',
    title: 'Spare Parts Stock & Reorder Alert',
    category: 'Inventory',
    period: 'June 2026',
    generatedAt: '2026-06-25',
    format: 'CSV',
    status: 'Ready',
    size: '620 KB',
  },
  {
    id: 'RPT-2026-03',
    title: 'Customer Retention & Feedback Digest',
    category: 'Customer',
    period: 'H1 2026',
    generatedAt: '2026-06-20',
    format: 'PDF',
    status: 'Ready',
    size: '2.1 MB',
  },
  {
    id: 'RPT-2026-02',
    title: 'Warranty Claims & Parts Return Log',
    category: 'Operations',
    period: 'June 2026',
    generatedAt: '2026-06-18',
    format: 'PDF',
    status: 'Processing',
    size: '—',
  },
]

export function Reports() {
  const [categoryFilter, setCategoryFilter] = React.useState<string>('all')

  const filteredReports = React.useMemo(() => {
    if (categoryFilter === 'all') return initialReports
    return initialReports.filter((r) => r.category === categoryFilter)
  }, [categoryFilter])

  const handleDownload = (report: ReportItem) => {
    if (report.status !== 'Ready') {
      toast.info(`${report.title} is still processing.`)
      return
    }
    toast.success(`Downloading ${report.title} (${report.format})`)
  }

  return (
    <div className='space-y-4'>
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>
              Generated Reports
            </CardTitle>
            <FileText className='text-muted-foreground h-4 w-4' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>24</div>
            <p className='text-muted-foreground text-xs'>
              5 generated this month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>
              Scheduled Exports
            </CardTitle>
            <FileSpreadsheet className='text-muted-foreground h-4 w-4' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>6</div>
            <p className='text-muted-foreground text-xs'>
              Weekly & monthly automated
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Last Export</CardTitle>
            <Download className='text-muted-foreground h-4 w-4' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>Today</div>
            <p className='text-muted-foreground text-xs'>
              Monthly Revenue Summary
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Storage Used</CardTitle>
            <Filter className='text-muted-foreground h-4 w-4' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>42.8 MB</div>
            <p className='text-muted-foreground text-xs'>Of 1 GB archive quota</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <CardTitle>Available Reports</CardTitle>
            <CardDescription>
              Download financial, operational, and inventory reports.
            </CardDescription>
          </div>
          <div className='flex items-center gap-2'>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className='w-[170px]'>
                <SelectValue placeholder='Filter category' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Categories</SelectItem>
                <SelectItem value='Financial'>Financial</SelectItem>
                <SelectItem value='Operations'>Operations</SelectItem>
                <SelectItem value='Inventory'>Inventory</SelectItem>
                <SelectItem value='Customer'>Customer</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant='outline'
              onClick={() =>
                toast.success('New custom report queued for generation.')
              }
            >
              Generate Report
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className='text-right'>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className='font-mono text-xs'>
                    {report.id}
                  </TableCell>
                  <TableCell className='font-medium'>{report.title}</TableCell>
                  <TableCell>
                    <Badge variant='secondary'>{report.category}</Badge>
                  </TableCell>
                  <TableCell>{report.period}</TableCell>
                  <TableCell>{report.format}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        report.status === 'Ready' ? 'default' : 'outline'
                      }
                    >
                      {report.status}
                    </Badge>
                  </TableCell>
                  <TableCell className='text-right'>
                    <Button
                      size='sm'
                      variant='ghost'
                      disabled={report.status !== 'Ready'}
                      onClick={() => handleDownload(report)}
                    >
                      <Download className='mr-1 h-4 w-4' />
                      Download
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
