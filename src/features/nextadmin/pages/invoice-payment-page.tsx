import { useState } from 'react'
import { CheckCircle2, CreditCard, Lock, Receipt } from 'lucide-react'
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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { NextAdminShell } from '../components/nextadmin-shell'

export default function InvoicePaymentPage() {
  const [cardholder, setCardholder] = useState('Elena Rostova')
  const [paid, setPaid] = useState(false)

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault()
    setPaid(true)
    toast.success('Payment of $2,305.73 processed successfully!')
  }

  return (
    <NextAdminShell
      title='Invoice Payment'
      description='Checkout summary and instant payment receipt.'
    >
      <div className='grid gap-6 lg:grid-cols-12'>
        {/* Checkout Form */}
        <Card className='lg:col-span-7'>
          <CardHeader>
            <CardTitle className='flex items-center gap-2 text-base'>
              <CreditCard className='h-4 w-4' />
              Payment Details
            </CardTitle>
            <CardDescription>
              Complete payment for Invoice #INV-2025-0891
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePay} className='space-y-4'>
              <div className='grid gap-2'>
                <Label htmlFor='cardholder'>Cardholder Name</Label>
                <Input
                  id='cardholder'
                  value={cardholder}
                  onChange={(e) => setCardholder(e.target.value)}
                />
              </div>
              <div className='grid gap-2'>
                <Label htmlFor='card-number'>Card Number</Label>
                <Input
                  id='card-number'
                  defaultValue='•••• •••• •••• 4242'
                  readOnly
                />
              </div>
              <div className='grid grid-cols-2 gap-4'>
                <div className='grid gap-2'>
                  <Label htmlFor='expiry'>Expiration</Label>
                  <Input id='expiry' defaultValue='09/28' readOnly />
                </div>
                <div className='grid gap-2'>
                  <Label htmlFor='cvc'>CVC</Label>
                  <Input id='cvc' defaultValue='842' readOnly />
                </div>
              </div>
              <Button type='submit' className='w-full' disabled={paid}>
                <Lock className='mr-2 h-4 w-4' />
                {paid ? 'Payment Completed' : 'Pay $2,305.73'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Receipt Summary */}
        <Card className='lg:col-span-5'>
          <CardHeader>
            <div className='flex items-center justify-between'>
              <CardTitle className='flex items-center gap-2 text-base'>
                <Receipt className='h-4 w-4' />
                Receipt Summary
              </CardTitle>
              <Badge variant={paid ? 'default' : 'secondary'}>
                {paid ? 'Paid' : 'Pending'}
              </Badge>
            </div>
            <CardDescription>Invoice #INV-2025-0891</CardDescription>
          </CardHeader>
          <CardContent className='space-y-3 text-sm'>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>
                Brake Pad & Rotor Service (x4)
              </span>
              <span>$1,280.00</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>
                Synthetic Oil Service (x6)
              </span>
              <span>$570.00</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>
                OBD-II Calibration (x2)
              </span>
              <span>$280.00</span>
            </div>
            <Separator />
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>Subtotal</span>
              <span>$2,130.00</span>
            </div>
            <div className='flex justify-between'>
              <span className='text-muted-foreground'>Tax (8.25%)</span>
              <span>$175.73</span>
            </div>
            <Separator />
            <div className='flex justify-between text-base font-bold'>
              <span>Total</span>
              <span>$2,305.73</span>
            </div>
          </CardContent>
          {paid && (
            <CardFooter className='bg-muted/40 flex items-center gap-2 border-t py-3 text-xs'>
              <CheckCircle2 className='h-4 w-4 text-emerald-600' />
              <span>
                Receipt sent to billing@metrofleet.com (Ref #TXN-99412)
              </span>
            </CardFooter>
          )}
        </Card>
      </div>
    </NextAdminShell>
  )
}
