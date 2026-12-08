import { Download, Printer } from 'lucide-react'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { NextAdminShell } from '../components/nextadmin-shell'

const lineItems = [
  {
    description: 'Fleet Brake Pad & Rotor Replacement (4x Vans)',
    qty: 4,
    unitPrice: 320,
  },
  {
    description: 'Full Synthetic Oil & Filter Service',
    qty: 6,
    unitPrice: 95,
  },
  {
    description: 'OBD-II Telemetry & Emissions Calibration',
    qty: 2,
    unitPrice: 140,
  },
]

export default function InvoiceBusinessPage() {
  const subtotal = lineItems.reduce(
    (sum, item) => sum + item.qty * item.unitPrice,
    0
  )
  const tax = subtotal * 0.0825
  const total = subtotal + tax

  return (
    <NextAdminShell
      title='Business Invoice'
      description='Standard B2B service invoice template ready for print or export.'
      actions={
        <div className='flex items-center gap-2'>
          <Button
            variant='outline'
            onClick={() => {
              window.print()
              toast.info('Print dialog opened')
            }}
          >
            <Printer className='mr-2 h-4 w-4' />
            Print
          </Button>
          <Button
            onClick={() => toast.success('Invoice INV-2025-0891 downloaded.')}
          >
            <Download className='mr-2 h-4 w-4' />
            Download PDF
          </Button>
        </div>
      }
    >
      <Card className='mx-auto max-w-4xl'>
        <CardHeader className='flex flex-col justify-between gap-4 sm:flex-row sm:items-start'>
          <div>
            <CardTitle className='text-xl'>GarageOps Service Center</CardTitle>
            <p className='text-muted-foreground mt-1 text-sm'>
              1420 Industrial Pkwy, Austin, TX 78758
            </p>
            <p className='text-muted-foreground text-sm'>
              billing@garageops.app · Tax ID: 84-2910482
            </p>
          </div>
          <div className='space-y-1 sm:text-right'>
            <div className='flex items-center gap-2 sm:justify-end'>
              <span className='text-lg font-bold'>#INV-2025-0891</span>
              <Badge variant='secondary'>Net 30</Badge>
            </div>
            <p className='text-muted-foreground text-xs'>
              Issued: Dec 01, 2025
            </p>
            <p className='text-muted-foreground text-xs'>Due: Dec 31, 2025</p>
          </div>
        </CardHeader>

        <CardContent className='space-y-6'>
          <Separator />

          <div className='grid gap-4 sm:grid-cols-2'>
            <div>
              <p className='text-muted-foreground text-xs font-medium uppercase'>
                Bill To
              </p>
              <p className='mt-1 font-semibold'>Metro Fleet Logistics LLC</p>
              <p className='text-muted-foreground text-sm'>
                Attn: Elena Rostova
              </p>
              <p className='text-muted-foreground text-sm'>
                890 Commerce Blvd, Dallas, TX 75201
              </p>
            </div>
            <div className='sm:text-right'>
              <p className='text-muted-foreground text-xs font-medium uppercase'>
                Reference
              </p>
              <p className='mt-1 text-sm font-medium'>PO #MFL-9921</p>
              <p className='text-muted-foreground text-sm'>
                Service Hub: Austin North
              </p>
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead className='text-right'>Qty</TableHead>
                <TableHead className='text-right'>Unit Price</TableHead>
                <TableHead className='text-right'>Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lineItems.map((item) => (
                <TableRow key={item.description}>
                  <TableCell className='font-medium'>
                    {item.description}
                  </TableCell>
                  <TableCell className='text-right'>{item.qty}</TableCell>
                  <TableCell className='text-right'>
                    ${item.unitPrice.toFixed(2)}
                  </TableCell>
                  <TableCell className='text-right font-medium'>
                    ${(item.qty * item.unitPrice).toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className='flex justify-end'>
            <div className='w-full max-w-xs space-y-2 text-sm'>
              <div className='flex justify-between'>
                <span className='text-muted-foreground'>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className='flex justify-between'>
                <span className='text-muted-foreground'>Tax (8.25%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className='flex justify-between text-base font-bold'>
                <span>Total Due</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </NextAdminShell>
  )
}
