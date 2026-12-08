import * as React from 'react'
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  DollarSign,
  Target,
  Users,
} from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Label,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts'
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

const pipelineData = [
  { stage: 'Qualified', value: 145000, deals: 42 },
  { stage: 'Discovery', value: 118000, deals: 31 },
  { stage: 'Proposal', value: 94000, deals: 22 },
  { stage: 'Negotiation', value: 68000, deals: 14 },
  { stage: 'Closed Won', value: 52000, deals: 11 },
]

const pipelineConfig = {
  value: {
    label: 'Pipeline Value ($)',
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig

const leadSourcesData = [
  { source: 'inbound', leads: 480, fill: 'var(--color-inbound)' },
  { source: 'outbound', leads: 310, fill: 'var(--color-outbound)' },
  { source: 'partner', leads: 225, fill: 'var(--color-partner)' },
  { source: 'events', leads: 145, fill: 'var(--color-events)' },
]

const leadSourcesConfig = {
  leads: { label: 'Leads' },
  inbound: { label: 'Inbound Web', color: 'var(--chart-1)' },
  outbound: { label: 'Outbound Sales', color: 'var(--chart-2)' },
  partner: { label: 'Partners', color: 'var(--chart-3)' },
  events: { label: 'Trade Events', color: 'var(--chart-4)' },
} satisfies ChartConfig

const recentDeals = [
  {
    id: 'DL-4091',
    client: 'Metro Fleet Logistics',
    initials: 'MF',
    owner: 'Elena Vance',
    value: '$48,500',
    stage: 'Closed Won',
    probability: '100%',
    closeDate: 'Dec 01, 2026',
  },
  {
    id: 'DL-4092',
    client: 'Apex Courier Group',
    initials: 'AC',
    owner: 'Marcus Chen',
    value: '$32,000',
    stage: 'Negotiation',
    probability: '80%',
    closeDate: 'Dec 08, 2026',
  },
  {
    id: 'DL-4093',
    client: 'Northstar Transit Co.',
    initials: 'NT',
    owner: 'Sarah Jenkins',
    value: '$27,400',
    stage: 'Proposal',
    probability: '60%',
    closeDate: 'Dec 14, 2026',
  },
  {
    id: 'DL-4094',
    client: 'BlueLine Delivery',
    initials: 'BD',
    owner: 'David Ross',
    value: '$19,800',
    stage: 'Discovery',
    probability: '40%',
    closeDate: 'Dec 21, 2026',
  },
  {
    id: 'DL-4095',
    client: 'Summit Auto Leasing',
    initials: 'SA',
    owner: 'Elena Vance',
    value: '$54,200',
    stage: 'Closed Won',
    probability: '100%',
    closeDate: 'Nov 28, 2026',
  },
]

const stageBadgeVariant = (
  stage: string
): 'default' | 'secondary' | 'outline' => {
  if (stage === 'Closed Won') return 'default'
  if (stage === 'Negotiation' || stage === 'Proposal') return 'secondary'
  return 'outline'
}

export default function CrmDashboard() {
  const [quarter, setQuarter] = React.useState('q4')

  const totalLeads = React.useMemo(
    () => leadSourcesData.reduce((acc, item) => acc + item.leads, 0),
    []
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
            <h1 className='text-2xl font-bold tracking-tight'>CRM Dashboard</h1>
            <p className='text-muted-foreground text-sm'>
              Track leads, sales pipeline velocity, and closed revenue.
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <Select value={quarter} onValueChange={setQuarter}>
              <SelectTrigger className='w-[140px]'>
                <SelectValue placeholder='Period' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='q4'>Q4 2026</SelectItem>
                <SelectItem value='q3'>Q3 2026</SelectItem>
                <SelectItem value='q2'>Q2 2026</SelectItem>
              </SelectContent>
            </Select>
            <Button variant='outline'>
              <Briefcase className='mr-2 h-4 w-4' />
              New Deal
            </Button>
          </div>
        </div>

        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Total Leads</CardTitle>
              <Users className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>1,160</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +11.4%
                </span>
                from last quarter
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Conversion Rate
              </CardTitle>
              <Target className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>24.8%</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +3.1%
                </span>
                from last quarter
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Pipeline Value
              </CardTitle>
              <DollarSign className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>$477,000</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +19.2%
                </span>
                active opportunities
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Deals Closed
              </CardTitle>
              <CheckCircle2 className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>64</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +9
                </span>
                deals vs target
              </p>
            </CardContent>
          </Card>
        </div>

        <div className='mt-6 grid gap-4 lg:grid-cols-7'>
          <Card className='lg:col-span-4'>
            <CardHeader>
              <CardTitle>Sales Pipeline</CardTitle>
              <CardDescription>
                Active deal value grouped by pipeline stage
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={pipelineConfig}
                className='h-[300px] w-full'
              >
                <BarChart
                  data={pipelineData}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <CartesianGrid vertical={false} strokeDasharray='3 3' />
                  <XAxis
                    dataKey='stage'
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value: number) =>
                      `$${Math.round(value / 1000)}k`
                    }
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent indicator='dashed' />}
                  />
                  <Bar
                    dataKey='value'
                    fill='var(--color-value)'
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className='lg:col-span-3'>
            <CardHeader>
              <CardTitle>Lead Sources</CardTitle>
              <CardDescription>
                Distribution of qualified leads by origin
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={leadSourcesConfig}
                className='mx-auto h-[300px] w-full'
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={leadSourcesData}
                    dataKey='leads'
                    nameKey='source'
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
                                {totalLeads.toLocaleString()}
                              </tspan>
                              <tspan
                                x={viewBox.cx}
                                y={(viewBox.cy || 0) + 22}
                                className='fill-muted-foreground text-xs'
                              >
                                Total Leads
                              </tspan>
                            </text>
                          )
                        }
                        return null
                      }}
                    />
                  </Pie>
                  <ChartLegend
                    content={<ChartLegendContent nameKey='source' />}
                  />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <Card className='mt-6'>
          <CardHeader>
            <CardTitle>Recent Deals</CardTitle>
            <CardDescription>
              Latest enterprise and fleet accounts in the sales pipeline
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Account</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Stage</TableHead>
                  <TableHead className='text-right'>Probability</TableHead>
                  <TableHead className='text-right'>Close Date</TableHead>
                  <TableHead className='text-right'>Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentDeals.map((deal) => (
                  <TableRow key={deal.id}>
                    <TableCell>
                      <div className='flex items-center gap-3'>
                        <Avatar className='h-8 w-8'>
                          <AvatarFallback className='text-xs'>
                            {deal.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className='font-medium'>{deal.client}</div>
                          <div className='text-muted-foreground text-xs'>
                            {deal.id}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{deal.owner}</TableCell>
                    <TableCell>
                      <Badge variant={stageBadgeVariant(deal.stage)}>
                        {deal.stage}
                      </Badge>
                    </TableCell>
                    <TableCell className='text-right'>
                      {deal.probability}
                    </TableCell>
                    <TableCell className='text-right'>
                      {deal.closeDate}
                    </TableCell>
                    <TableCell className='text-right font-semibold'>
                      {deal.value}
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
