import { useState } from 'react'
import { Check } from 'lucide-react'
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
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { NextAdminShell } from '../components/nextadmin-shell'

const tiers = [
  {
    name: 'Starter',
    description: 'Essential tools for independent 1–3 bay workshops.',
    monthly: 49,
    yearly: 39,
    popular: false,
    features: [
      'Up to 3 service bays',
      '5 technician seats',
      'Digital work orders & estimates',
      'Email support',
    ],
  },
  {
    name: 'Pro',
    description: 'Full-featured operations suite for growing service centers.',
    monthly: 149,
    yearly: 119,
    popular: true,
    features: [
      'Up to 10 service bays',
      '20 technician seats',
      'Automated fleet reminders & SMS',
      'QuickBooks & Stripe sync',
      'Priority phone support',
    ],
  },
  {
    name: 'Enterprise',
    description: 'Multi-location scale, custom SLAs, and dedicated onboarding.',
    monthly: 349,
    yearly: 289,
    popular: false,
    features: [
      'Unlimited service bays & locations',
      'Unlimited team members',
      'Custom API & ERP webhooks',
      'Dedicated account manager',
      '99.99% uptime SLA',
    ],
  },
]

export default function PricingTablesPage() {
  const [yearly, setYearly] = useState(true)

  return (
    <NextAdminShell
      title='Pricing Tables'
      description='Choose the plan that fits your workshop capacity and growth.'
      actions={
        <div className='flex items-center gap-2'>
          <Label htmlFor='billing-toggle' className='text-sm'>
            Monthly
          </Label>
          <Switch
            id='billing-toggle'
            checked={yearly}
            onCheckedChange={setYearly}
          />
          <Label htmlFor='billing-toggle' className='text-sm'>
            Yearly <Badge variant='secondary'>Save 20%</Badge>
          </Label>
        </div>
      }
    >
      <div className='grid gap-6 lg:grid-cols-3'>
        {tiers.map((tier) => {
          const price = yearly ? tier.yearly : tier.monthly
          return (
            <Card
              key={tier.name}
              className={
                tier.popular ? 'border-primary shadow-sm' : undefined
              }
            >
              <CardHeader>
                <div className='flex items-center justify-between'>
                  <CardTitle>{tier.name}</CardTitle>
                  {tier.popular && <Badge>Most Popular</Badge>}
                </div>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className='space-y-6'>
                <div>
                  <span className='text-4xl font-bold'>${price}</span>
                  <span className='text-muted-foreground text-sm'>
                    /month {yearly ? '(billed annually)' : ''}
                  </span>
                </div>
                <ul className='space-y-2.5 text-sm'>
                  {tier.features.map((feature) => (
                    <li key={feature} className='flex items-center gap-2'>
                      <Check className='text-primary h-4 w-4 shrink-0' />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className='w-full'
                  variant={tier.popular ? 'default' : 'outline'}
                  onClick={() =>
                    toast.success(
                      `Selected ${tier.name} (${yearly ? 'Yearly' : 'Monthly'}) plan`
                    )
                  }
                >
                  Choose {tier.name}
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    </NextAdminShell>
  )
}
