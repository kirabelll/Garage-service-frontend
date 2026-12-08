import * as React from 'react'
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Home,
  Info,
  Loader2,
  Plus,
  Send,
  Sparkles,
  Trash2,
  TriangleAlert,
} from 'lucide-react'
import { toast } from 'sonner'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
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
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { NextAdminPageShell } from './page-shell'

export function AccordionShowcasePage() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0)

  const faqs = [
    {
      q: 'How does NextAdmin organize route modules?',
      a: 'Each view is powered by TanStack Router file-based routes under src/routes/_authenticated/ paired with modular feature components.',
    },
    {
      q: 'Can I customize the theme and color tokens?',
      a: 'Yes. All components use Tailwind v4 CSS variables and shadcn/ui semantic tokens for seamless light and dark mode switching.',
    },
    {
      q: 'Are charts responsive across mobile and desktop?',
      a: 'All Recharts visualizations are wrapped in ChartContainer with ResponsiveContainer and themed tooltips.',
    },
  ]

  return (
    <NextAdminPageShell
      title='Accordion'
      description='Expandable FAQ and disclosure panels built with Collapsible.'
      breadcrumb={['UI Elements', 'Accordion']}
    >
      <Card>
        <CardHeader>
          <CardTitle>Collapsible FAQ Panels</CardTitle>
          <CardDescription>
            Click any item header to expand or collapse its content.
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-3'>
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <Collapsible
                key={item.q}
                open={isOpen}
                onOpenChange={(open) => setOpenIndex(open ? idx : null)}
                className='rounded-lg border'
              >
                <CollapsibleTrigger asChild>
                  <button
                    type='button'
                    className='flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium hover:bg-muted/50'
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent className='text-muted-foreground border-t px-4 py-3 text-sm'>
                  {item.a}
                </CollapsibleContent>
              </Collapsible>
            )
          })}
        </CardContent>
      </Card>
    </NextAdminPageShell>
  )
}

export function AlertsShowcasePage() {
  return (
    <NextAdminPageShell
      title='Alerts'
      description='Contextual feedback banners for info, success, warning, and error states.'
      breadcrumb={['UI Elements', 'Alerts']}
    >
      <div className='grid gap-4'>
        <Alert>
          <Info className='h-4 w-4' />
          <AlertTitle>System Information</AlertTitle>
          <AlertDescription>
            A new dashboard update is available. Refresh your browser when ready.
          </AlertDescription>
        </Alert>

        <Alert className='border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'>
          <CheckCircle2 className='h-4 w-4' />
          <AlertTitle>Deployment Succeeded</AlertTitle>
          <AlertDescription className='text-emerald-700/90 dark:text-emerald-300/90'>
            All 42 service checks passed and production traffic is healthy.
          </AlertDescription>
        </Alert>

        <Alert className='border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'>
          <TriangleAlert className='h-4 w-4' />
          <AlertTitle>API Quota Approaching Limit</AlertTitle>
          <AlertDescription className='text-amber-700/90 dark:text-amber-300/90'>
            You have consumed 85% of your monthly telemetry request quota.
          </AlertDescription>
        </Alert>

        <Alert variant='destructive'>
          <AlertCircle className='h-4 w-4' />
          <AlertTitle>Connection Error</AlertTitle>
          <AlertDescription>
            Unable to reach the billing webhook endpoint. Retrying in 30 seconds.
          </AlertDescription>
        </Alert>
      </div>
    </NextAdminPageShell>
  )
}

export function AvatarsShowcasePage() {
  const members = [
    { initials: 'LC', name: 'Liam Carter', status: 'bg-emerald-500' },
    { initials: 'ML', name: 'Maya Lin', status: 'bg-emerald-500' },
    { initials: 'NP', name: 'Noah Patel', status: 'bg-amber-500' },
    { initials: 'SR', name: 'Sofia Rossi', status: 'bg-slate-400' },
  ]

  return (
    <NextAdminPageShell
      title='Avatars'
      description='User avatar sizes, online status indicators, and stacked avatar groups.'
      breadcrumb={['UI Elements', 'Avatars']}
    >
      <div className='grid gap-6 md:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Avatar Sizes & Status Dots</CardTitle>
            <CardDescription>
              Compact to large avatars with live presence badges.
            </CardDescription>
          </CardHeader>
          <CardContent className='flex flex-wrap items-center gap-6'>
            {members.map((m, i) => (
              <div key={m.initials} className='relative'>
                <Avatar
                  className={
                    i === 0
                      ? 'h-8 w-8'
                      : i === 1
                        ? 'h-10 w-10'
                        : i === 2
                          ? 'h-12 w-12'
                          : 'h-14 w-14'
                  }
                >
                  <AvatarFallback>{m.initials}</AvatarFallback>
                </Avatar>
                <span
                  className={`ring-background absolute right-0 bottom-0 h-3 w-3 rounded-full ring-2 ${m.status}`}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Stacked Avatar Group</CardTitle>
            <CardDescription>
              Overlapping team member indicators for project cards.
            </CardDescription>
          </CardHeader>
          <CardContent className='flex items-center gap-4'>
            <div className='flex -space-x-3'>
              {members.map((m) => (
                <Avatar
                  key={m.initials}
                  className='ring-background h-10 w-10 ring-2'
                >
                  <AvatarFallback>{m.initials}</AvatarFallback>
                </Avatar>
              ))}
              <Avatar className='ring-background h-10 w-10 ring-2'>
                <AvatarFallback className='bg-primary text-primary-foreground text-xs'>
                  +8
                </AvatarFallback>
              </Avatar>
            </div>
            <span className='text-muted-foreground text-sm'>
              12 team members assigned
            </span>
          </CardContent>
        </Card>
      </div>
    </NextAdminPageShell>
  )
}

export function BadgesShowcasePage() {
  return (
    <NextAdminPageShell
      title='Badges'
      description='Semantic status pills, outline tags, and icon-prefixed badges.'
      breadcrumb={['UI Elements', 'Badges']}
    >
      <div className='grid gap-6 md:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Standard Variants</CardTitle>
            <CardDescription>
              Built-in shadcn/ui Badge variants.
            </CardDescription>
          </CardHeader>
          <CardContent className='flex flex-wrap gap-3'>
            <Badge>Default</Badge>
            <Badge variant='secondary'>Secondary</Badge>
            <Badge variant='outline'>Outline</Badge>
            <Badge variant='destructive'>Destructive</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pill & Icon Badges</CardTitle>
            <CardDescription>
              Rounded pills and badges paired with lucide-react icons.
            </CardDescription>
          </CardHeader>
          <CardContent className='flex flex-wrap gap-3'>
            <Badge className='rounded-full px-3'>
              <Sparkles className='h-3 w-3' />
              New Release
            </Badge>
            <Badge
              variant='secondary'
              className='rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
            >
              <CheckCircle2 className='h-3 w-3' />
              Verified
            </Badge>
            <Badge
              variant='secondary'
              className='rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300'
            >
              <TriangleAlert className='h-3 w-3' />
              Pending Review
            </Badge>
          </CardContent>
        </Card>
      </div>
    </NextAdminPageShell>
  )
}

export function BreadcrumbsShowcasePage() {
  return (
    <NextAdminPageShell
      title='Breadcrumbs'
      description='Accessible Tailwind navigation breadcrumbs with chevron and slash separators.'
      breadcrumb={['UI Elements', 'Breadcrumbs']}
    >
      <Card>
        <CardHeader>
          <CardTitle>Breadcrumb Styles</CardTitle>
          <CardDescription>
            Clean hierarchy indicators for multi-level admin routes.
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-6'>
          <nav
            aria-label='Chevron Breadcrumb'
            className='text-muted-foreground flex items-center gap-2 rounded-lg border p-3 text-sm'
          >
            <Home className='h-4 w-4' />
            <ChevronRight className='h-4 w-4' />
            <span className='hover:text-foreground cursor-pointer'>
              Settings
            </span>
            <ChevronRight className='h-4 w-4' />
            <span className='text-foreground font-medium'>Billing & Plans</span>
          </nav>

          <nav
            aria-label='Slash Breadcrumb'
            className='text-muted-foreground flex items-center gap-2 rounded-lg border p-3 text-sm'
          >
            <span className='hover:text-foreground cursor-pointer'>
              Dashboard
            </span>
            <span>/</span>
            <span className='hover:text-foreground cursor-pointer'>Tables</span>
            <span>/</span>
            <span className='text-foreground font-medium'>Data Tables</span>
          </nav>
        </CardContent>
      </Card>
    </NextAdminPageShell>
  )
}

export function ButtonsShowcasePage() {
  const [loading, setLoading] = React.useState(false)

  const handleLoadingClick = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast.success('Action completed!')
    }, 900)
  }

  return (
    <NextAdminPageShell
      title='Buttons'
      description='Button variants, sizes, icon buttons, and interactive loading states.'
      breadcrumb={['UI Elements', 'Buttons']}
    >
      <div className='grid gap-6 md:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Button Variants</CardTitle>
            <CardDescription>
              Primary, secondary, outline, ghost, destructive, and link styles.
            </CardDescription>
          </CardHeader>
          <CardContent className='flex flex-wrap gap-3'>
            <Button>Primary</Button>
            <Button variant='secondary'>Secondary</Button>
            <Button variant='outline'>Outline</Button>
            <Button variant='ghost'>Ghost</Button>
            <Button variant='destructive'>Destructive</Button>
            <Button variant='link'>Link</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sizes & With Icons</CardTitle>
            <CardDescription>
              Small, default, large, icon-only, and async loading buttons.
            </CardDescription>
          </CardHeader>
          <CardContent className='flex flex-wrap items-center gap-3'>
            <Button size='sm'>
              <Plus className='mr-1.5 h-3.5 w-3.5' />
              Small
            </Button>
            <Button>
              <Send className='mr-2 h-4 w-4' />
              Default
            </Button>
            <Button size='lg'>Large Action</Button>
            <Button size='icon' variant='outline' aria-label='Delete'>
              <Trash2 className='h-4 w-4' />
            </Button>
            <Button onClick={handleLoadingClick} disabled={loading}>
              {loading && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
              {loading ? 'Processing...' : 'Trigger Async'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </NextAdminPageShell>
  )
}

export function CardsShowcasePage() {
  return (
    <NextAdminPageShell
      title='Cards'
      description='Flexible content containers with headers, descriptions, metrics, and footers.'
      breadcrumb={['UI Elements', 'Cards']}
    >
      <div className='grid gap-6 md:grid-cols-3'>
        <Card>
          <CardHeader>
            <Badge className='w-fit'>Featured</Badge>
            <CardTitle className='mt-2'>Pro Workspace</CardTitle>
            <CardDescription>
              Ideal for growing service centers and multi-bay teams.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className='text-3xl font-bold'>
              $49<span className='text-muted-foreground text-sm'>/mo</span>
            </div>
            <p className='text-muted-foreground mt-2 text-sm'>
              Includes unlimited work orders, analytics exports, and priority
              support.
            </p>
          </CardContent>
          <CardFooter>
            <Button
              className='w-full'
              onClick={() => toast.success('Pro Workspace selected.')}
            >
              Upgrade Plan
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Uptime</CardTitle>
            <CardDescription>Last 30 days service availability</CardDescription>
          </CardHeader>
          <CardContent className='space-y-2'>
            <div className='text-3xl font-bold text-emerald-600 dark:text-emerald-400'>
              99.98%
            </div>
            <p className='text-muted-foreground text-sm'>
              Zero unplanned outages recorded across all regional clusters.
            </p>
          </CardContent>
          <CardFooter className='justify-between text-xs'>
            <span className='text-muted-foreground'>Updated 2m ago</span>
            <Badge variant='outline'>Healthy</Badge>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Note</CardTitle>
            <CardDescription>Team announcement card</CardDescription>
          </CardHeader>
          <CardContent>
            <p className='text-muted-foreground text-sm leading-relaxed'>
              Q4 inventory reconciliation is scheduled for Friday at 17:00 UTC.
              Ensure all pending purchase orders are approved beforehand.
            </p>
          </CardContent>
          <CardFooter className='justify-end gap-2'>
            <Button variant='ghost' size='sm'>
              Dismiss
            </Button>
            <Button
              size='sm'
              onClick={() => toast.info('Announcement acknowledged.')}
            >
              Acknowledge
            </Button>
          </CardFooter>
        </Card>
      </div>
    </NextAdminPageShell>
  )
}
