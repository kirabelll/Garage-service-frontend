import * as React from 'react'
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Clock,
  Eye,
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
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'

const trafficData = [
  { date: 'Jan', visitors: 18400, pageviews: 42100 },
  { date: 'Feb', visitors: 21200, pageviews: 48900 },
  { date: 'Mar', visitors: 24800, pageviews: 56200 },
  { date: 'Apr', visitors: 23100, pageviews: 53400 },
  { date: 'May', visitors: 28900, pageviews: 67800 },
  { date: 'Jun', visitors: 32400, pageviews: 74500 },
  { date: 'Jul', visitors: 35600, pageviews: 81200 },
  { date: 'Aug', visitors: 34200, pageviews: 78900 },
  { date: 'Sep', visitors: 39100, pageviews: 89400 },
  { date: 'Oct', visitors: 42800, pageviews: 96300 },
  { date: 'Nov', visitors: 45200, pageviews: 102400 },
  { date: 'Dec', visitors: 48900, pageviews: 112800 },
]

const trafficConfig = {
  visitors: {
    label: 'Unique Visitors',
    color: 'var(--chart-1)',
  },
  pageviews: {
    label: 'Pageviews',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

const channelsData = [
  { channel: 'organic', visitors: 42800, fill: 'var(--color-organic)' },
  { channel: 'direct', visitors: 28400, fill: 'var(--color-direct)' },
  { channel: 'referral', visitors: 18900, fill: 'var(--color-referral)' },
  { channel: 'social', visitors: 14200, fill: 'var(--color-social)' },
]

const channelsConfig = {
  visitors: { label: 'Visitors' },
  organic: { label: 'Organic Search', color: 'var(--chart-1)' },
  direct: { label: 'Direct', color: 'var(--chart-2)' },
  referral: { label: 'Referral', color: 'var(--chart-3)' },
  social: { label: 'Social Media', color: 'var(--chart-4)' },
} satisfies ChartConfig

const topPages = [
  {
    path: '/services/brake-inspection',
    title: 'Brake Inspection & Repair',
    views: 28450,
    uniqueVisitors: 21340,
    bounceRate: '28.4%',
    avgTime: '3m 42s',
    trend: '+14.2%',
  },
  {
    path: '/booking/schedule',
    title: 'Online Service Booking',
    views: 22190,
    uniqueVisitors: 18420,
    bounceRate: '21.8%',
    avgTime: '4m 15s',
    trend: '+19.5%',
  },
  {
    path: '/services/oil-change',
    title: 'Synthetic Oil Change Packages',
    views: 18740,
    uniqueVisitors: 14910,
    bounceRate: '34.1%',
    avgTime: '2m 58s',
    trend: '+8.7%',
  },
  {
    path: '/pricing/diagnostics',
    title: 'Engine Diagnostics Pricing',
    views: 15320,
    uniqueVisitors: 12100,
    bounceRate: '39.6%',
    avgTime: '2m 34s',
    trend: '-2.1%',
  },
  {
    path: '/about/locations',
    title: 'Service Center Locations',
    views: 12890,
    uniqueVisitors: 10450,
    bounceRate: '31.2%',
    avgTime: '3m 05s',
    trend: '+6.4%',
  },
]

export default function AnalyticsDashboard() {
  const [range, setRange] = React.useState<'6m' | '12m'>('12m')
  const [deviceFilter, setDeviceFilter] = React.useState('all')

  const filteredTraffic = React.useMemo(
    () => (range === '6m' ? trafficData.slice(-6) : trafficData),
    [range]
  )

  const totalChannelVisitors = React.useMemo(
    () => channelsData.reduce((acc, item) => acc + item.visitors, 0),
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
            <h1 className='text-2xl font-bold tracking-tight'>
              Analytics Dashboard
            </h1>
            <p className='text-muted-foreground text-sm'>
              Monitor web traffic, acquisition channels, and top performing
              pages.
            </p>
          </div>
          <div className='flex items-center gap-2'>
            <Select value={deviceFilter} onValueChange={setDeviceFilter}>
              <SelectTrigger className='w-[150px]'>
                <SelectValue placeholder='Device' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Devices</SelectItem>
                <SelectItem value='desktop'>Desktop</SelectItem>
                <SelectItem value='mobile'>Mobile</SelectItem>
                <SelectItem value='tablet'>Tablet</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Unique Visitors
              </CardTitle>
              <Users className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>104,300</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +14.8%
                </span>
                from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Total Pageviews
              </CardTitle>
              <Eye className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>284,920</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +18.2%
                </span>
                from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>Bounce Rate</CardTitle>
              <Activity className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>31.4%</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowDownRight className='h-3 w-3' />
                  -2.6%
                </span>
                improvement vs last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <CardTitle className='text-sm font-medium'>
                Avg. Session
              </CardTitle>
              <Clock className='text-muted-foreground h-4 w-4' />
            </CardHeader>
            <CardContent>
              <div className='text-2xl font-bold'>3m 48s</div>
              <p className='text-muted-foreground flex items-center gap-1 text-xs'>
                <span className='inline-flex items-center font-medium text-emerald-600 dark:text-emerald-400'>
                  <ArrowUpRight className='h-3 w-3' />
                  +12s
                </span>
                from last month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className='mt-6 grid gap-4 lg:grid-cols-7'>
          <Card className='lg:col-span-4'>
            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
              <div>
                <CardTitle>Traffic Overview</CardTitle>
                <CardDescription>
                  Unique visitors and pageviews across the selected period
                </CardDescription>
              </div>
              <Tabs
                value={range}
                onValueChange={(v) => setRange(v as '6m' | '12m')}
              >
                <TabsList>
                  <TabsTrigger value='6m'>6M</TabsTrigger>
                  <TabsTrigger value='12m'>12M</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent className='pt-4'>
              <ChartContainer
                config={trafficConfig}
                className='h-[300px] w-full'
              >
                <AreaChart
                  data={filteredTraffic}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id='fillVisitors'
                      x1='0'
                      y1='0'
                      x2='0'
                      y2='1'
                    >
                      <stop
                        offset='5%'
                        stopColor='var(--color-visitors)'
                        stopOpacity={0.35}
                      />
                      <stop
                        offset='95%'
                        stopColor='var(--color-visitors)'
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                    <linearGradient
                      id='fillPageviews'
                      x1='0'
                      y1='0'
                      x2='0'
                      y2='1'
                    >
                      <stop
                        offset='5%'
                        stopColor='var(--color-pageviews)'
                        stopOpacity={0.35}
                      />
                      <stop
                        offset='95%'
                        stopColor='var(--color-pageviews)'
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} strokeDasharray='3 3' />
                  <XAxis
                    dataKey='date'
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value: number) =>
                      `${Math.round(value / 1000)}k`
                    }
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent indicator='dot' />}
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Area
                    type='monotone'
                    dataKey='pageviews'
                    stroke='var(--color-pageviews)'
                    fill='url(#fillPageviews)'
                    strokeWidth={2}
                  />
                  <Area
                    type='monotone'
                    dataKey='visitors'
                    stroke='var(--color-visitors)'
                    fill='url(#fillVisitors)'
                    strokeWidth={2}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card className='lg:col-span-3'>
            <CardHeader>
              <CardTitle>Top Channels</CardTitle>
              <CardDescription>
                Acquisition breakdown by traffic source
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={channelsConfig}
                className='mx-auto h-[300px] w-full'
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={channelsData}
                    dataKey='visitors'
                    nameKey='channel'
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
                                {totalChannelVisitors.toLocaleString()}
                              </tspan>
                              <tspan
                                x={viewBox.cx}
                                y={(viewBox.cy || 0) + 22}
                                className='fill-muted-foreground text-xs'
                              >
                                Total Visitors
                              </tspan>
                            </text>
                          )
                        }
                        return null
                      }}
                    />
                  </Pie>
                  <ChartLegend
                    content={<ChartLegendContent nameKey='channel' />}
                  />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        <Card className='mt-6'>
          <CardHeader>
            <CardTitle>Top Pages</CardTitle>
            <CardDescription>
              Most visited landing and service pages over the last 30 days
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Page</TableHead>
                  <TableHead className='text-right'>Pageviews</TableHead>
                  <TableHead className='text-right'>Unique Visitors</TableHead>
                  <TableHead className='text-right'>Bounce Rate</TableHead>
                  <TableHead className='text-right'>Avg. Time</TableHead>
                  <TableHead className='text-right'>Trend</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topPages.map((page) => {
                  const isPositive = page.trend.startsWith('+')
                  return (
                    <TableRow key={page.path}>
                      <TableCell>
                        <div className='font-medium'>{page.title}</div>
                        <div className='text-muted-foreground text-xs'>
                          {page.path}
                        </div>
                      </TableCell>
                      <TableCell className='text-right font-medium'>
                        {page.views.toLocaleString()}
                      </TableCell>
                      <TableCell className='text-right'>
                        {page.uniqueVisitors.toLocaleString()}
                      </TableCell>
                      <TableCell className='text-right'>
                        {page.bounceRate}
                      </TableCell>
                      <TableCell className='text-right'>
                        {page.avgTime}
                      </TableCell>
                      <TableCell className='text-right'>
                        <Badge
                          variant={isPositive ? 'secondary' : 'destructive'}
                        >
                          {page.trend}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
