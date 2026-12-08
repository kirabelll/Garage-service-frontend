import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Label,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts'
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
import { NextAdminPageShell } from './page-shell'

const monthlyBarData = [
  { month: 'Jan', revenue: 4200, expenses: 2400 },
  { month: 'Feb', revenue: 5100, expenses: 2800 },
  { month: 'Mar', revenue: 4800, expenses: 2600 },
  { month: 'Apr', revenue: 6300, expenses: 3100 },
  { month: 'May', revenue: 5900, expenses: 2950 },
  { month: 'Jun', revenue: 7200, expenses: 3400 },
]

const barConfig = {
  revenue: {
    label: 'Revenue',
    color: 'var(--chart-1)',
  },
  expenses: {
    label: 'Expenses',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

const weeklyChannelData = [
  { day: 'Mon', direct: 180, organic: 240, referral: 95 },
  { day: 'Tue', direct: 210, organic: 280, referral: 110 },
  { day: 'Wed', direct: 240, organic: 310, referral: 130 },
  { day: 'Thu', direct: 195, organic: 260, referral: 105 },
  { day: 'Fri', direct: 270, organic: 340, referral: 145 },
  { day: 'Sat', direct: 150, organic: 190, referral: 85 },
  { day: 'Sun', direct: 130, organic: 170, referral: 75 },
]

const stackedConfig = {
  direct: { label: 'Direct', color: 'var(--chart-1)' },
  organic: { label: 'Organic', color: 'var(--chart-2)' },
  referral: { label: 'Referral', color: 'var(--chart-3)' },
} satisfies ChartConfig

export function BarChartsPage() {
  return (
    <NextAdminPageShell
      title='Bar Charts'
      description='Grouped and stacked Recharts bar visualizations wrapped in ChartContainer.'
      breadcrumb={['Charts', 'Bar Charts']}
    >
      <div className='grid gap-6 lg:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Grouped Revenue vs Expenses</CardTitle>
            <CardDescription>
              Monthly financial comparison across H1 2026.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={barConfig} className='h-[320px] w-full'>
              <BarChart data={monthlyBarData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey='month'
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar
                  dataKey='revenue'
                  fill='var(--color-revenue)'
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey='expenses'
                  fill='var(--color-expenses)'
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Stacked Weekly Traffic</CardTitle>
            <CardDescription>
              Daily visitor breakdown by acquisition channel.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={stackedConfig} className='h-[320px] w-full'>
              <BarChart data={weeklyChannelData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey='day'
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar
                  dataKey='direct'
                  stackId='traffic'
                  fill='var(--color-direct)'
                  radius={[0, 0, 0, 0]}
                />
                <Bar
                  dataKey='organic'
                  stackId='traffic'
                  fill='var(--color-organic)'
                  radius={[0, 0, 0, 0]}
                />
                <Bar
                  dataKey='referral'
                  stackId='traffic'
                  fill='var(--color-referral)'
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </NextAdminPageShell>
  )
}

const yearlyTrendData = [
  { month: 'Jan', productSales: 1860, operatingCost: 1120 },
  { month: 'Feb', productSales: 2050, operatingCost: 1210 },
  { month: 'Mar', productSales: 2370, operatingCost: 1290 },
  { month: 'Apr', productSales: 2730, operatingCost: 1380 },
  { month: 'May', productSales: 2590, operatingCost: 1320 },
  { month: 'Jun', productSales: 3140, operatingCost: 1450 },
  { month: 'Jul', productSales: 3490, operatingCost: 1520 },
  { month: 'Aug', productSales: 3320, operatingCost: 1490 },
]

const lineConfig = {
  productSales: {
    label: 'Product Sales',
    color: 'var(--chart-1)',
  },
  operatingCost: {
    label: 'Operating Cost',
    color: 'var(--chart-4)',
  },
} satisfies ChartConfig

const userGrowthData = [
  { week: 'W1', activeUsers: 1240, newSignups: 340 },
  { week: 'W2', activeUsers: 1480, newSignups: 420 },
  { week: 'W3', activeUsers: 1620, newSignups: 490 },
  { week: 'W4', activeUsers: 1890, newSignups: 560 },
  { week: 'W5', activeUsers: 2150, newSignups: 610 },
  { week: 'W6', activeUsers: 2430, newSignups: 690 },
]

const areaConfig = {
  activeUsers: {
    label: 'Active Users',
    color: 'var(--chart-2)',
  },
  newSignups: {
    label: 'New Signups',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig

export function LineChartsPage() {
  return (
    <NextAdminPageShell
      title='Line & Area Charts'
      description='Multi-series line and area charts for revenue trends and user growth.'
      breadcrumb={['Charts', 'Line Charts']}
    >
      <div className='grid gap-6 lg:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Multi-Series Line Chart</CardTitle>
            <CardDescription>
              Product sales vs operating cost trajectory.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={lineConfig} className='h-[320px] w-full'>
              <LineChart data={yearlyTrendData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey='month'
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line
                  type='monotone'
                  dataKey='productSales'
                  stroke='var(--color-productSales)'
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />
                <Line
                  type='monotone'
                  dataKey='operatingCost'
                  stroke='var(--color-operatingCost)'
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Multi-Series Area Chart</CardTitle>
            <CardDescription>
              Weekly active users compared against new registrations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={areaConfig} className='h-[320px] w-full'>
              <AreaChart data={userGrowthData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey='week'
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Area
                  type='monotone'
                  dataKey='activeUsers'
                  fill='var(--color-activeUsers)'
                  fillOpacity={0.25}
                  stroke='var(--color-activeUsers)'
                  strokeWidth={2}
                />
                <Area
                  type='monotone'
                  dataKey='newSignups'
                  fill='var(--color-newSignups)'
                  fillOpacity={0.35}
                  stroke='var(--color-newSignups)'
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </NextAdminPageShell>
  )
}

const trafficSourceData = [
  { name: 'direct', label: 'Direct', value: 420, fill: 'var(--chart-1)' },
  { name: 'organic', label: 'Organic', value: 680, fill: 'var(--chart-2)' },
  { name: 'social', label: 'Social', value: 310, fill: 'var(--chart-3)' },
  { name: 'referral', label: 'Referral', value: 240, fill: 'var(--chart-4)' },
]

const deviceShareData = [
  { name: 'desktop', label: 'Desktop', value: 58, fill: 'var(--chart-1)' },
  { name: 'mobile', label: 'Mobile', value: 31, fill: 'var(--chart-2)' },
  { name: 'tablet', label: 'Tablet', value: 11, fill: 'var(--chart-5)' },
]

const pieConfig = {
  direct: { label: 'Direct', color: 'var(--chart-1)' },
  organic: { label: 'Organic', color: 'var(--chart-2)' },
  social: { label: 'Social', color: 'var(--chart-3)' },
  referral: { label: 'Referral', color: 'var(--chart-4)' },
  desktop: { label: 'Desktop', color: 'var(--chart-1)' },
  mobile: { label: 'Mobile', color: 'var(--chart-2)' },
  tablet: { label: 'Tablet', color: 'var(--chart-5)' },
} satisfies ChartConfig

export function PieChartsPage() {
  const totalVisitors = trafficSourceData.reduce(
    (sum, item) => sum + item.value,
    0
  )

  return (
    <NextAdminPageShell
      title='Pie & Donut Charts'
      description='Standard pie and donut distribution charts wrapped in ChartContainer.'
      breadcrumb={['Charts', 'Pie Charts']}
    >
      <div className='grid gap-6 lg:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources (Pie Chart)</CardTitle>
            <CardDescription>
              Proportional breakdown of {totalVisitors.toLocaleString()} weekly
              sessions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={pieConfig}
              className='mx-auto aspect-square max-h-[320px]'
            >
              <PieChart>
                <ChartTooltip
                  content={<ChartTooltipContent nameKey='label' />}
                />
                <Pie
                  data={trafficSourceData}
                  dataKey='value'
                  nameKey='label'
                  outerRadius={110}
                >
                  {trafficSourceData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartLegend
                  content={<ChartLegendContent nameKey='name' />}
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Device Share (Donut Chart)</CardTitle>
            <CardDescription>
              Session share across desktop, mobile, and tablet clients.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={pieConfig}
              className='mx-auto aspect-square max-h-[320px]'
            >
              <PieChart>
                <ChartTooltip
                  content={<ChartTooltipContent nameKey='label' />}
                />
                <Pie
                  data={deviceShareData}
                  dataKey='value'
                  nameKey='label'
                  innerRadius={65}
                  outerRadius={110}
                  strokeWidth={4}
                >
                  {deviceShareData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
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
                              100%
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy || 0) + 20}
                              className='fill-muted-foreground text-xs'
                            >
                              Sessions
                            </tspan>
                          </text>
                        )
                      }
                      return null
                    }}
                  />
                </Pie>
                <ChartLegend
                  content={<ChartLegendContent nameKey='name' />}
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </NextAdminPageShell>
  )
}
