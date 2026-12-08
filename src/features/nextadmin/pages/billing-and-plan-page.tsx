import { CreditCard, Download, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { NextAdminShell } from '../components/nextadmin-shell'

const usageMetrics = [
  { label: 'Active Service Bays', used: 8, limit: 10 },
  { label: 'Team Seats', used: 14, limit: 20 },
  { label: 'Cloud Storage (GB)', used: 37, limit: 60 },
]

const billingHistory = [
  {
    id: 'INV-2025-11',
    date: 'Nov 01, 2025',
    amount: '$149.00',
    status: 'Paid',
    plan: 'Pro Garage Plan',
  },
  {
    id: 'INV-2025-10',
    date: 'Oct 01, 2025',
    amount: '$149.00',
    status: 'Paid',
    plan: 'Pro Garage Plan',
  },
  {
    id: 'INV-2025-09',
    date: 'Sep 01, 2025',
    amount: '$149.00',
    status: 'Paid',
    plan: 'Pro Garage Plan',
  },
]

export default function BillingAndPlanPage() {
  return (
    <NextAdminShell
      title='Billing & Plan'
      description='Monitor subscription usage, payment methods, and past invoices.'
    >
      <div className='grid gap-6 lg:grid-cols-12'>
        {/* Current Plan Card */}
        <Card className='lg:col-span-7'>
          <CardHeader className='flex flex-row items-start justify-between'>
            <div>
              <div className='flex items-center gap-2'>
                <CardTitle className='text-lg'>Pro Garage Plan</CardTitle>
                <Badge>Active</Badge>
              </div>
              <CardDescription>
                Billed monthly · Next renewal on Dec 01, 2025
              </CardDescription>
            </div>
            <div className='text-right'>
              <span className='text-2xl font-bold'>$149</span>
              <span className='text-muted-foreground text-xs'>/month</span>
            </div>
          </CardHeader>
          <CardContent className='space-y-4'>
            {usageMetrics.map((metric) => {
              const pct = Math.round((metric.used / metric.limit) * 100)
              return (
                <div key={metric.label} className='space-y-1.5'>
                  <div className='flex items-center justify-between text-sm'>
                    <span className='font-medium'>{metric.label}</span>
                    <span className='text-muted-foreground'>
                      {metric.used} / {metric.limit} ({pct}%)
                    </span>
                  </div>
                  <div className='bg-muted h-2 w-full overflow-hidden rounded-full'>
                    <div
                      className='bg-primary h-full rounded-full'
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </CardContent>
          <CardFooter className='flex justify-end gap-2'>
            <Button
              variant='outline'
              onClick={() => toast.info('Plan comparison opened')}
            >
              Change Plan
            </Button>
            <Button
              onClick={() =>
                toast.success('Upgraded to Enterprise priority support!')
              }
            >
              <Sparkles className='mr-2 h-4 w-4' />
              Upgrade
            </Button>
          </CardFooter>
        </Card>

        {/* Payment Method */}
        <Card className='lg:col-span-5'>
          <CardHeader>
            <CardTitle className='text-base'>Payment Method</CardTitle>
            <CardDescription>
              Primary card used for automatic monthly renewals.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='flex items-center justify-between rounded-lg border p-4'>
              <div className='flex items-center gap-3'>
                <div className='bg-muted rounded-md p-2'>
                  <CreditCard className='h-5 w-5' />
                </div>
                <div>
                  <p className='text-sm font-medium'>Visa ending in 4242</p>
                  <p className='text-muted-foreground text-xs'>
                    Expires 09/2028 · Default
                  </p>
                </div>
              </div>
              <Badge variant='secondary'>Verified</Badge>
            </div>
            <Button
              variant='outline'
              className='w-full'
              onClick={() =>
                toast.info('Payment method update link sent to billing email.')
              }
            >
              Update Payment Method
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Billing History */}
      <Card>
        <CardHeader>
          <CardTitle className='text-base'>Billing History</CardTitle>
          <CardDescription>
            Download PDF receipts for your accounting records.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className='text-right'>Receipt</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {billingHistory.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className='font-medium'>{row.id}</TableCell>
                  <TableCell>{row.plan}</TableCell>
                  <TableCell>{row.date}</TableCell>
                  <TableCell>{row.amount}</TableCell>
                  <TableCell>
                    <Badge variant='secondary'>{row.status}</Badge>
                  </TableCell>
                  <TableCell className='text-right'>
                    <Button
                      variant='ghost'
                      size='sm'
                      onClick={() => toast.success(`Downloaded ${row.id}.pdf`)}
                    >
                      <Download className='mr-1 h-4 w-4' />
                      PDF
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </NextAdminShell>
  )
}
