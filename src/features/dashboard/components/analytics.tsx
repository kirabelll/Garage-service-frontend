import * as React from 'react'
import { TrendingUp, Wrench, Clock, Star, Users, DollarSign, Target } from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Label,
  Line,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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

const serviceCategoryData = [
  { category: 'engine', jobs: 275, fill: 'var(--color-engine)' },
  { category: 'brakes', jobs: 200, fill: 'var(--color-brakes)' },
  { category: 'oil', jobs: 187, fill: 'var(--color-oil)' },
  { category: 'tires', jobs: 173, fill: 'var(--color-tires)' },
  { category: 'diagnostics', jobs: 90, fill: 'var(--color-diagnostics)' },
]

const serviceCategoryConfig = {
  jobs: {
    label: 'Services',
  },
  engine: {
    label: 'Engine Repair',
    color: 'var(--chart-1)',
  },
  brakes: {
    label: 'Brake Service',
    color: 'var(--chart-2)',
  },
  oil: {
    label: 'Oil & Filter',
    color: 'var(--chart-3)',
  },
  tires: {
    label: 'Tires & Alignment',
    color: 'var(--chart-4)',
  },
  diagnostics: {
    label: 'Diagnostics',
    color: 'var(--chart-5)',
  },
} satisfies ChartConfig

const vehicleTypeData = [
  { vehicle: 'sedan', revenue: 18400, fill: 'var(--color-sedan)' },
  { vehicle: 'suv', revenue: 14200, fill: 'var(--color-suv)' },
  { vehicle: 'truck', revenue: 9600, fill: 'var(--color-truck)' },
  { vehicle: 'ev', revenue: 5100, fill: 'var(--color-ev)' },
]

const vehicleTypeConfig = {
  revenue: {
    label: 'Revenue ($)',
  },
  sedan: {
    label: 'Sedan',
    color: 'var(--chart-1)',
  },
  suv: {
    label: 'SUV',
    color: 'var(--chart-2)',
  },
  truck: {
    label: 'Truck',
    color: 'var(--chart-3)',
  },
  ev: {
    label: 'EV / Hybrid',
    color: 'var(--chart-4)',
  },
} satisfies ChartConfig

const monthlyVolumeData = [
  { month: 'Jan', completed: 142, scheduled: 160 },
  { month: 'Feb', completed: 158, scheduled: 172 },
  { month: 'Mar', completed: 176, scheduled: 189 },
  { month: 'Apr', completed: 164, scheduled: 180 },
  { month: 'May', completed: 195, scheduled: 210 },
  { month: 'Jun', completed: 214, scheduled: 226 },
]

const monthlyVolumeConfig = {
  completed: {
    label: 'Completed',
    color: 'var(--chart-1)',
  },
  scheduled: {
    label: 'Scheduled',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

// Additional data for new charts
const revenueTrendData = [
  { month: 'Jan', actual: 4250, target: 4000, forecast: null },
  { month: 'Feb', actual: 3890, target: 4200, forecast: null },
  { month: 'Mar', actual: 5120, target: 4500, forecast: null },
  { month: 'Apr', actual: 4780, target: 4800, forecast: null },
  { month: 'May', actual: 5640, target: 5000, forecast: null },
  { month: 'Jun', actual: 6190, target: 5200, forecast: null },
  { month: 'Jul', actual: 5820, target: 5500, forecast: null },
  { month: 'Aug', actual: 6450, target: 5800, forecast: null },
  { month: 'Sep', actual: 5930, target: 6000, forecast: 6200 },
  { month: 'Oct', actual: 6720, target: 6300, forecast: 6800 },
  { month: 'Nov', actual: 7150, target: 6600, forecast: 7300 },
  { month: 'Dec', actual: 7680, target: 6900, forecast: 7800 },
]

const revenueTrendConfig = {
  actual: {
    label: 'Actual Revenue',
    color: 'var(--chart-1)',
  },
  target: {
    label: 'Target',
    color: 'var(--chart-2)',
  },
  forecast: {
    label: 'Forecast',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig

const customerMetricsData = [
  { month: 'Jan', new: 45, retained: 180, lost: 12 },
  { month: 'Feb', new: 52, retained: 185, lost: 8 },
  { month: 'Mar', new: 48, retained: 192, lost: 10 },
  { month: 'Apr', new: 61, retained: 200, lost: 9 },
  { month: 'May', new: 55, retained: 210, lost: 7 },
  { month: 'Jun', new: 67, retained: 225, lost: 11 },
]

const customerMetricsConfig = {
  new: {
    label: 'New Customers',
    color: 'var(--chart-1)',
  },
  retained: {
    label: 'Retained',
    color: 'var(--chart-2)',
  },
  lost: {
    label: 'Churned',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig

const technicianPerformanceData = [
  { name: 'Mike Chen', efficiency: 92, jobs: 145, rating: 4.9, revenue: 28400 },
  { name: 'Sarah Johnson', efficiency: 88, jobs: 132, rating: 4.8, revenue: 24600 },
  { name: 'David Park', efficiency: 85, jobs: 128, rating: 4.7, revenue: 21800 },
  { name: 'Lisa Martinez', efficiency: 90, jobs: 138, rating: 4.8, revenue: 26200 },
  { name: 'James Wilson', efficiency: 82, jobs: 115, rating: 4.6, revenue: 19400 },
]

const technicianConfig = {
  efficiency: {
    label: 'Efficiency %',
    color: 'var(--chart-1)',
  },
  rating: {
    label: 'Rating',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

const serviceDurationData = [
  { range: '< 1 hr', count: 85, avgRevenue: 120 },
  { range: '1-2 hrs', count: 210, avgRevenue: 280 },
  { range: '2-4 hrs', count: 195, avgRevenue: 520 },
  { range: '4-8 hrs', count: 125, avgRevenue: 890 },
  { range: '8+ hrs', count: 45, avgRevenue: 1450 },
]

const serviceDurationConfig = {
  count: {
    label: 'Number of Jobs',
    color: 'var(--chart-1)',
  },
  avgRevenue: {
    label: 'Avg Revenue ($)',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

const serviceBayUtilizationData = [
  { bay: 'Bay 1', utilization: 88, revenue: 18500 },
  { bay: 'Bay 2', utilization: 92, revenue: 21200 },
  { bay: 'Bay 3', utilization: 76, revenue: 14800 },
  { bay: 'Bay 4', utilization: 84, revenue: 16400 },
  { bay: 'Bay 5', utilization: 69, revenue: 11200 },
  { bay: 'Bay 6', utilization: 73, revenue: 12800 },
]

const bayUtilizationConfig = {
  utilization: {
    label: 'Utilization %',
    color: 'var(--chart-1)',
  },
  revenue: {
    label: 'Revenue ($)',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

export function Analytics() {
  const totalJobs = React.useMemo(() => {
    return serviceCategoryData.reduce((acc, curr) => acc + curr.jobs, 0)
  }, [])

  return (
    <div className='space-y-4'>
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>
              Total Services
            </CardTitle>
            <Wrench className='text-muted-foreground h-4 w-4' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>925</div>
            <p className='text-muted-foreground text-xs'>
              +14.2% from last quarter
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>
              Avg. Turnaround
            </CardTitle>
            <Clock className='text-muted-foreground h-4 w-4' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>3.4 hrs</div>
            <p className='text-muted-foreground text-xs'>
              -18 mins faster than last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>
              Customer Rating
            </CardTitle>
            <Star className='text-muted-foreground h-4 w-4' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>4.8 / 5.0</div>
            <p className='text-muted-foreground text-xs'>
              Based on 412 verified reviews
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>
              Repeat Customers
            </CardTitle>
            <Users className='text-muted-foreground h-4 w-4' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>68.4%</div>
            <p className='text-muted-foreground text-xs'>
              +5.1% retention rate
            </p>
          </CardContent>
        </Card>
      </div>

      <div className='grid grid-cols-1 gap-4 lg:grid-cols-7'>
        <Card className='col-span-1 flex flex-col lg:col-span-3'>
          <CardHeader className='items-center pb-0'>
            <CardTitle>Service Breakdown</CardTitle>
            <CardDescription>January - June 2026</CardDescription>
          </CardHeader>
          <CardContent className='flex-1 pb-0'>
            <ChartContainer
              config={serviceCategoryConfig}
              className='mx-auto aspect-square max-h-[280px]'
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={serviceCategoryData}
                  dataKey='jobs'
                  nameKey='category'
                  innerRadius={60}
                  strokeWidth={5}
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
                              className='fill-foreground text-3xl font-bold'
                            >
                              {totalJobs.toLocaleString()}
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy || 0) + 24}
                              className='fill-muted-foreground'
                            >
                              Services
                            </tspan>
                          </text>
                        )
                      }
                      return null
                    }}
                  />
                </Pie>
                <ChartLegend
                  content={<ChartLegendContent nameKey='category' />}
                  className='-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center'
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className='flex-col gap-2 text-sm'>
            <div className='flex items-center gap-2 leading-none font-medium'>
              Trending up by 14.2% this quarter{' '}
              <TrendingUp className='h-4 w-4' />
            </div>
            <div className='text-muted-foreground leading-none'>
              Showing completed service orders by category
            </div>
          </CardFooter>
        </Card>

        <Card className='col-span-1 flex flex-col lg:col-span-4'>
          <CardHeader>
            <CardTitle>Monthly Service Volume</CardTitle>
            <CardDescription>
              Scheduled vs. completed jobs over the last 6 months
            </CardDescription>
          </CardHeader>
          <CardContent className='flex-1'>
            <ChartContainer
              config={monthlyVolumeConfig}
              className='min-h-[260px] w-full'
            >
              <BarChart accessibilityLayer data={monthlyVolumeData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey='month'
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar
                  dataKey='scheduled'
                  fill='var(--color-scheduled)'
                  radius={4}
                />
                <Bar
                  dataKey='completed'
                  fill='var(--color-completed)'
                  radius={4}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
        <Card className='flex flex-col'>
          <CardHeader className='items-center pb-0'>
            <CardTitle>Revenue by Vehicle Type</CardTitle>
            <CardDescription>Share of total service revenue</CardDescription>
          </CardHeader>
          <CardContent className='flex-1 pb-0'>
            <ChartContainer
              config={vehicleTypeConfig}
              className='mx-auto aspect-square max-h-[260px]'
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={vehicleTypeData}
                  dataKey='revenue'
                  nameKey='vehicle'
                  label
                />
                <ChartLegend
                  content={<ChartLegendContent nameKey='vehicle' />}
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className='flex-col gap-2 text-sm'>
            <div className='text-muted-foreground leading-none'>
              Sedans & SUVs account for 69% of total workshop revenue
            </div>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Performing Services</CardTitle>
            <CardDescription>
              Highest volume and revenue contribution this period
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {[
                {
                  name: 'Engine Diagnostics & Repair',
                  count: '275 jobs',
                  share: '30%',
                  revenue: '$18,450',
                },
                {
                  name: 'Brake Pad & Rotor Replacement',
                  count: '200 jobs',
                  share: '22%',
                  revenue: '$11,200',
                },
                {
                  name: 'Full Synthetic Oil & Filter',
                  count: '187 jobs',
                  share: '20%',
                  revenue: '$6,545',
                },
                {
                  name: 'Wheel Alignment & Tire Rotation',
                  count: '173 jobs',
                  share: '19%',
                  revenue: '$7,785',
                },
                {
                  name: 'Electrical & Battery Diagnostics',
                  count: '90 jobs',
                  share: '9%',
                  revenue: '$3,320',
                },
              ].map((item) => (
                <div
                  key={item.name}
                  className='flex items-center justify-between border-b pb-3 last:border-0 last:pb-0'
                >
                  <div className='space-y-1'>
                    <p className='text-sm leading-none font-medium'>
                      {item.name}
                    </p>
                    <p className='text-muted-foreground text-xs'>
                      {item.count} ({item.share})
                    </p>
                  </div>
                  <div className='font-mono text-sm font-semibold'>
                    {item.revenue}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Trend Analysis */}
      <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
        <Card className='flex flex-col'>
          <CardHeader>
            <CardTitle>Revenue Trend Analysis</CardTitle>
            <CardDescription>
              Actual vs target revenue with year-end forecast
            </CardDescription>
          </CardHeader>
          <CardContent className='flex-1'>
            <ChartContainer
              config={revenueTrendConfig}
              className='min-h-[300px] w-full'
            >
              <AreaChart accessibilityLayer data={revenueTrendData}>
                <defs>
                  <linearGradient id='color-actual' x1='0' y1='0' x2='0' y2='1'>
                    <stop offset='5%' stopColor='var(--color-actual)' stopOpacity={0.3} />
                    <stop offset='95%' stopColor='var(--color-actual)' stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id='color-forecast' x1='0' y1='0' x2='0' y2='1'>
                    <stop offset='5%' stopColor='var(--color-forecast)' stopOpacity={0.2} />
                    <stop offset='95%' stopColor='var(--color-forecast)' stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray='3 3' />
                <XAxis
                  dataKey='month'
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Area
                  type='monotone'
                  dataKey='actual'
                  fill='url(#color-actual)'
                  stroke='var(--color-actual)'
                  strokeWidth={2}
                />
                <Line
                  type='monotone'
                  dataKey='target'
                  stroke='var(--color-target)'
                  strokeWidth={2}
                  strokeDasharray='5 5'
                  dot={false}
                />
                <Area
                  type='monotone'
                  dataKey='forecast'
                  fill='url(#color-forecast)'
                  stroke='var(--color-forecast)'
                  strokeWidth={2}
                  strokeDasharray='5 5'
                  dot={false}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className='flex-col gap-2 text-sm'>
            <div className='text-muted-foreground leading-none'>
              Forecast based on current growth trajectory (Sept-Dec)
            </div>
          </CardFooter>
        </Card>

        {/* Customer Acquisition & Retention */}
        <Card className='flex flex-col'>
          <CardHeader>
            <CardTitle>Customer Acquisition & Retention</CardTitle>
            <CardDescription>
              Monthly new, retained, and churned customers
            </CardDescription>
          </CardHeader>
          <CardContent className='flex-1'>
            <ChartContainer
              config={customerMetricsConfig}
              className='min-h-[300px] w-full'
            >
              <BarChart accessibilityLayer data={customerMetricsData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey='month'
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey='retained' fill='var(--color-retained)' radius={[4, 4, 0, 0]} />
                <Bar dataKey='new' fill='var(--color-new)' radius={[4, 4, 0, 0]} />
                <Bar dataKey='lost' fill='var(--color-lost)' radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className='flex-col gap-2 text-sm'>
            <div className='text-muted-foreground leading-none'>
              Net growth: +248 customers in 6 months (94.2% retention rate)
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Technician Performance & Service Duration */}
      <div className='grid grid-cols-1 gap-4 lg:grid-cols-7'>
        <Card className='col-span-1 flex flex-col lg:col-span-4'>
          <CardHeader>
            <CardTitle>Technician Performance</CardTitle>
            <CardDescription>
              Efficiency, job count, and customer rating by technician
            </CardDescription>
          </CardHeader>
          <CardContent className='flex-1'>
            <ChartContainer
              config={technicianConfig}
              className='min-h-[300px] w-full'
            >
              <BarChart
                accessibilityLayer
                data={technicianPerformanceData}
                layout='vertical'
              >
                <CartesianGrid horizontal={false} />
                <XAxis tickLine={false} axisLine={false} />
                <YAxis
                  type='category'
                  dataKey='name'
                  tickLine={false}
                  axisLine={false}
                  width={100}
                />
                <ChartTooltip
                  content={<ChartTooltipContent
                    formatter={(value, name) => {
                      if (name === 'efficiency') return [`${value}%`, 'Efficiency']
                      if (name === 'rating') return [value, 'Rating']
                      return [value, name]
                    }}
                  />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey='efficiency' fill='var(--color-efficiency)' radius={[0, 4, 4, 0]} />
                <Bar dataKey='rating' fill='var(--color-rating)' radius={[0, 4, 4, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className='flex-col gap-2 text-sm'>
            <div className='flex flex-wrap gap-4 text-xs text-muted-foreground'>
              {technicianPerformanceData.map((tech) => (
                <span key={tech.name}>
                  {tech.name}: {tech.jobs} jobs • ${tech.revenue.toLocaleString()}
                </span>
              ))}
            </div>
          </CardFooter>
        </Card>

        <Card className='col-span-1 flex flex-col lg:col-span-3'>
          <CardHeader>
            <CardTitle>Service Duration Distribution</CardTitle>
            <CardDescription>
              Job count and average revenue by service duration
            </CardDescription>
          </CardHeader>
          <CardContent className='flex-1'>
            <ChartContainer
              config={serviceDurationConfig}
              className='min-h-[300px] w-full'
            >
              <BarChart accessibilityLayer data={serviceDurationData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey='range'
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey='count' fill='var(--color-count)' radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className='flex-col gap-2 text-sm'>
            <div className='text-muted-foreground leading-none'>
              Peak efficiency in 1-4 hour range • 8+ hr jobs yield 12x revenue of quick jobs
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Service Bay Utilization & Revenue per Bay */}
      <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
        <Card className='flex flex-col'>
          <CardHeader>
            <CardTitle>Service Bay Utilization</CardTitle>
            <CardDescription>
              Bay efficiency and revenue contribution
            </CardDescription>
          </CardHeader>
          <CardContent className='flex-1'>
            <ChartContainer
              config={bayUtilizationConfig}
              className='min-h-[300px] w-full'
            >
              <BarChart accessibilityLayer data={serviceBayUtilizationData} layout='vertical'>
                <CartesianGrid horizontal={false} />
                <XAxis tickLine={false} axisLine={false} />
                <YAxis
                  type='category'
                  dataKey='bay'
                  tickLine={false}
                  axisLine={false}
                  width={60}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey='utilization' fill='var(--color-utilization)' radius={[0, 4, 4, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className='flex-col gap-2 text-sm'>
            <div className='flex flex-wrap gap-4 text-xs text-muted-foreground'>
              {serviceBayUtilizationData.map((bay) => (
                <span key={bay.bay}>
                  {bay.bay}: {bay.utilization}% • ${bay.revenue.toLocaleString()}
                </span>
              ))}
            </div>
          </CardFooter>
        </Card>

        {/* Revenue per Bay - Horizontal Bar */}
        <Card className='flex flex-col'>
          <CardHeader>
            <CardTitle>Revenue per Bay</CardTitle>
            <CardDescription>
              Individual bay revenue contribution to total
            </CardDescription>
          </CardHeader>
          <CardContent className='flex-1'>
            <ChartContainer
              config={{
                revenue: {
                  label: 'Revenue ($)',
                  color: 'var(--chart-1)',
                },
              }}
              className='min-h-[300px] w-full'
            >
              <BarChart
                accessibilityLayer
                data={serviceBayUtilizationData
                  .slice()
                  .sort((a, b) => b.revenue - a.revenue)}
                layout='vertical'
              >
                <CartesianGrid horizontal={false} />
                <XAxis tickLine={false} axisLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(1)}k`} />
                <YAxis
                  type='category'
                  dataKey='bay'
                  tickLine={false}
                  axisLine={false}
                  width={60}
                />
                <ChartTooltip
                  content={<ChartTooltipContent
                    formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                  />}
                />
                <Bar
                  dataKey='revenue'
                  fill='var(--color-revenue)'
                  radius={[0, 4, 4, 0]}
                  maxBarSize={40}
                >
                  {serviceBayUtilizationData
                    .slice()
                    .sort((a, b) => b.revenue - a.revenue)
                    .map((bay, index) => (
                      <Cell key={bay.bay} fill={`var(--color-${['bay1','bay2','bay3','bay4','bay5','bay6'][index]})`} />
                    ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
          <CardFooter className='flex-col gap-2 text-sm'>
            <div className='text-muted-foreground leading-none'>
              Bay 2 leads at $21.2k • Bottom 2 bays represent 22% of capacity
            </div>
          </CardFooter>
        </Card>
      </div>

      {/* Key Insights Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Key Insights & Recommendations</CardTitle>
          <CardDescription>
            Data-driven observations for operational improvements
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            <div className='p-4 bg-muted/50 rounded-lg'>
              <div className='flex items-center gap-2 mb-2'>
                <Target className='h-5 w-5 text-primary' />
                <span className='font-medium'>Optimize Bay 5 & 6</span>
              </div>
              <p className='text-sm text-muted-foreground'>
                31% below avg utilization. Consider dedicated quick-service lane.
              </p>
            </div>
            <div className='p-4 bg-muted/50 rounded-lg'>
              <div className='flex items-center gap-2 mb-2'>
                <TrendingUp className='h-5 w-5 text-primary' />
                <span className='font-medium'>Grow EV Services</span>
              </div>
              <p className='text-sm text-muted-foreground'>
                Only 6.6% of revenue. EV/hybrid market growing 40% YoY.
              </p>
            </div>
            <div className='p-4 bg-muted/50 rounded-lg'>
              <div className='flex items-center gap-2 mb-2'>
                <DollarSign className='h-5 w-5 text-primary' />
                <span className='font-medium'>Upsell Long Jobs</span>
              </div>
              <p className='text-sm text-muted-foreground'>
                4+ hr jobs avg $890+. Bundle diagnostics with major repairs.
              </p>
            </div>
            <div className='p-4 bg-muted/50 rounded-lg'>
              <div className='flex items-center gap-2 mb-2'>
                <Users className='h-5 w-5 text-primary' />
                <span className='font-medium'>Retention Focus</span>
              </div>
              <p className='text-sm text-muted-foreground'>
                94.2% retention strong. Target lost customers (avg 9.5/mo) with win-back.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
