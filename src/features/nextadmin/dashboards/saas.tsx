import * as React from 'react'
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  CreditCard,
  DollarSign,
  Users,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Label,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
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
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'

const mrrGrowthData = [
  { month: 'May', mrr: 62400, netNew: 4200 },
  { month: 'Jun', mrr: 67800, netNew: 5400 },
  { month: 'Jul', mrr: 72100, netNew: 4300 },
  { month: 'Aug', mrr: 78500, netNew: 6400 },
  { month: 'Sep', mrr: 84900, netNew: 6400 },
  { month: 'Oct', mrr: 91200, netNew: 6300 },
  { month: 'Nov', mrr: 97600, netNew: 6400 },
  { month: 'Dec', mrr: 104800, netNew: 7200 },
]

const mrrConfig = {
  mrr: {
    label: 'Total MRR ($)',
    color: 'var(--chart-1)',
  },
  netNew: {
    label: 'Net New MRR ($)',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

const planDistributionData = [
  { plan: 'enterprise', subscribers: 148, fill: 'var(--color-enterprise)' },
  { plan: 'pro', subscribers: 524, fill: 'var(--color-pro)' },
  { plan: 'starter', subscribers: 812, fill: 'var(--color-starter)' },
]

const planConfig = {
  subscribers: { label: 'Subscribers' },
  enterprise: { label: 'Enterprise', color: 'var(--chart-1)' },
  pro: { label: 'Pro Fleet', color: 'var(--chart-2)' },
  starter: { label: 'Starter', color: 'var(--chart-3)' },
} satisfies ChartConfig

const recentSubscriptions = [
  {
    customer: 'Velocity Auto Care',
    initials: 'VA',
    email: 'billing@velocityauto.io',
    plan: 'Enterprise',
    billing: 'Annual',
    amount: '$1,490/mo',
    status: 'Active',
  },
  {
    customer: 'Harbor Fleet Services',
    initials: 'HF',
    email: 'ops@harborfleet.com',
    plan: 'Pro Fleet',
    billing: 'Monthly',
    amount: '$349/mo',
    status: 'Active',
  },
  {
    customer: 'Precision Motors',
    initials: 'PM',
    email: 'finance@precisionmotors.co',
    plan: 'Pro Fleet',
    billing: 'Annual',
    amount: '$299/mo',
    status: 'Trialing',
  },
  {
    customer: 'Citywide Garage LLC',
    initials: 'CG',
    email: 'admin@citywidegarage.net',
    plan: 'Starter',
    billing: 'Monthly',
    amount: '$99/mo',
    status: 'Active',
  },
  {
    customer: 'Redwood Diagnostics',
    initials: 'RD',
    email: 'accounts@redwooddiag.com',
    plan: 'Starter',
    billing: 'Monthly',
    amount: '$99/mo',
    status: 'Past Due',
  },
]

export default function SaasDashboard() {
  const [billingFilter, setBillingFilter] = React.useState('all')

  const totalSubscribers = React.useMemo(
    () => planDistributionData.reduce((acc, item) => acc + item.subscribers, 0),
    []
  )

  const filteredSubs = React.useMemo(
    () =>
      billingFilter === 'all'
        ? recentSubscriptions
        : recentSubscriptions.filter(
            (s) => s.billing.toLowerCase() === billingFilter
          ),
    [billingFilter]
  )

  return (
    <>
      <Header>
        <div className='ml-auto flex items-center space-x-4'>
          <Search />
          <ThemeSwitch />
          <ProfileDropdown />
        </div>
      </Header>

      <Main>
        <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <h1 className='text-2xl font-bold tracking-tight'>
              SaaS Dashboard
            </h1>
            <p className='text-muted-foreground text-sm'>
              Recurring revenue, subscription tiers, and customer retention
              metrics.
            </p>
          </div>
          <Select value={billingFilter} onValueChange={setBillingFilter}>
            <SelectTrigger className='w-[160px]'>
              <SelectValue placeholder='Billing Cycle' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>All Cycles</SelectItem>
              <SelectItem value='monthly'>Monthly</SelectItem>
              <SelectItem value='annual'>Annual</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>MRR</CardTitle>
              <DollarSign className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>$104,800</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +7.4%
                </span>
                from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Active Subscriptions
              </CardTitle>
              <Users className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>1,484</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +68
                </span>
                new accounts this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Churn Rate</CardTitle>
              <Activity className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>1.82%</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowDownRight className='h-3 w-3' />
                  -0.34%
                </span>
                lower than last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>ARPU</CardTitle>
              <CreditCard className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>$70.62</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +4.1%
                </span>
                average revenue per user
              </p>
            </CardContent>
          </Card>
        </div>

        <div className='mt-6 grid gap-4 lg:grid-cols-7'>
          <Card className='lg:col-span-4'>
            <CardHeader>
              <CardTitle>MRR Growth</CardTitle>
              <CardDescription>
                Monthly recurring revenue and net new expansion
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={mrrConfig} className='h-[300px] w-full'>
                <AreaChart
                  data={mrrGrowthData}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id='fillMrr' x1='0' y1='0' x2='0' y2='1'>
                      <stop
                        offset='5%'
                        stopColor='var(--color-mrr)'
                        stopOpacity={0.35}
                      />
                      <stop
                        offset='95%'
                        stopColor='var(--color-mrr)'
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} strokeDasharray='3 3' />
                  <XAxis
                    dataKey='month'
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`}
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent indicator='dot' />}
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Area
                    type='monotone'
                    dataKey='mrr'
                    stroke='var(--color-mrr)'
                    fill='url(#fillMrr)'
                    strokeWidth={2}
                  />
                  <Area
                    type='monotone'
                    dataKey='netNew'
                    stroke='var(--color-netNew)'
                    fill='var(--color-netNew)'
                    fillOpacity={0.15}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className='lg:col-span-3'>
            <CardHeader>
              <CardTitle>Plan Distribution</CardTitle>
              <CardDescription>
                Active subscribers across pricing tiers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={planConfig}
                className='mx-auto h-[300px] w-full'
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={planDistributionData}
                    dataKey='subscribers'
                    nameKey='plan'
                    innerRadius={64}
                    outerRadius={95}
                    strokeWidth={4}
                  >
                    <Label
                      content={({ viewBox }) => {
                        if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                          return (
                            <text
                              x={viewBox.cx}
                              y={viewBox.cy}
                              textAnchor='middle'
                              dominantBaseline='middle'
                            >
                              <tspan
                                x={viewBox.cx}
                                y={viewBox.cy}
                                className='fill-foreground text-2xl font-bold'
                              >
                                {totalSubscribers.toLocaleString()}
                              </tspan>
                              <tspan
                                x={viewBox.cx}
                                y={(viewBox.cy || 0) + 22}
                                className='fill-muted-foreground text-xs'
                              >
                                Subscribers
                              </tspan>
                            </text>
                          )
                        }
                        return null
                      }}
                    />
                  </Pie>
                  <ChartLegend
                    content={<ChartLegendContent nameKey='plan' />}
                  />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <Card className='mt-6'>
          <CardHeader>
            <CardTitle>Recent Subscriptions</CardTitle>
            <CardDescription>
              Latest subscription signups, upgrades, and renewals
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Billing</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className='text-right'>Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSubs.map((sub) => (
                  <TableRow key={sub.email}>
                    <TableCell>
                      <div className='flex items-center gap-3'>
                        <Avatar className='h-8 w-8'>
                          <AvatarFallback className='text-xs'>
                            {sub.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className='font-medium'>{sub.customer}</div>
                          <div className='text-muted-foreground text-xs'>
                            {sub.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{sub.plan}</TableCell>
                    <TableCell>{sub.billing}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          sub.status === 'Active'
                            ? 'default'
                            : sub.status === 'Trialing'
                              ? 'secondary'
                              : 'destructive'
                        }
                      >
                        {sub.status}
                      </Badge>
                    </TableCell>
                    <TableCell className='text-right font-semibold'>
                      {sub.amount}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
